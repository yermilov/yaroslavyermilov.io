#!/usr/bin/env python3
"""Builds the pi session replay shown beside the Offline Llama game.

    python3 apps/web/scripts/offline-llama-session/build.py

Reads raw/ and writes src/components/lab/offline-llama/session.json.

raw/ is the recording of the session in which a local model wrote the game: one pi session, one
`pi -p --mode json --continue` process per prompt, each process's JSON event stream saved line by
line with the wall-clock second it arrived (events-N.jsonl.gz, "<epoch>\t<record>"). Nothing in the
replay is reconstructed: prompts, thinking, replies, tool calls with their arguments and results,
token counts and compactions are pi's own records, and every block plays for as long as it took.

Two things are left out, both on purpose:
  - the time between two pi processes (the prompts were written and the result checked by hand
    there) is cut down to PAUSE_S;
  - long tool results and long multi-line shell commands are shortened the way pi's interface
    folds them ("... (N more lines)").

One stream is cut short and stays that way: events-4 ends in the middle of a request, because the
laptop ran out of battery there. The request that never finished is not shown; the next prompt
(prompt-5) is the one that tells the model what happened.

raw/slim.py made the committed streams from the captured ones (it drops the repeated per-token
usage counters and the end-of-run copies of messages that are already in the stream).
"""

from __future__ import annotations

import gzip
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = HERE / "raw"
OUT = HERE.parents[1] / "src" / "components" / "lab" / "offline-llama" / "session.json"

PAUSE_S = 1.0  # shown between two pi processes
READ_LINES = 8  # lines of a tool result kept, as in pi's folded view
BASH_LINES = 12
COMMAND_LINES = 12  # lines of a multi-line shell command kept


def records(n: int):
    with gzip.open(RAW / f"events-{n}.jsonl.gz", "rt", encoding="utf-8") as f:
        for line in f:
            stamp, _, body = line.partition("\t")
            yield float(stamp), json.loads(body)


def text_of(content) -> str:
    if isinstance(content, str):
        return content
    return "".join(c.get("text", "") for c in content if c.get("type") == "text")


def folded(text: str, keep: int, cls: str = "out") -> list[list[str]]:
    lines = text.rstrip("\n").split("\n") if text.strip() else []
    out = [[cls, line] for line in lines[:keep]]
    if len(lines) > keep:
        out.append(["dim", f"... ({len(lines) - keep} more lines)"])
    return out


def tool_view(name: str, args: dict) -> tuple[str, list[list[str]]]:
    """Title and streamed body of a tool call, from its arguments."""
    if name == "bash":
        command = str(args.get("command", "")).rstrip("\n").split("\n")
        if len(command) > COMMAND_LINES:
            command = command[:COMMAND_LINES] + [f"... ({len(command) - COMMAND_LINES} more lines)"]
        return "\n".join(command), []
    path = str(args.get("path", ""))
    if name == "write":
        return path, [["code", line] for line in str(args.get("content", "")).split("\n")]
    if name == "edit":
        body: list[list[str]] = []
        edits = args.get("edits")
        if not isinstance(edits, list):
            edits = [args]
        for i, edit in enumerate(edits):
            if i:
                body.append(["dim", "..."])
            body += [["del", f"- {line}"] for line in str(edit.get("oldText", "")).split("\n")]
            body += [["add", f"+ {line}"] for line in str(edit.get("newText", "")).split("\n")]
        return path, body
    if name == "read":
        extra = [f"{k}={args[k]}" for k in ("offset", "limit") if k in args]
        return path + (f" ({', '.join(extra)})" if extra else ""), []
    return json.dumps(args, ensure_ascii=False)[:200], []


def main() -> None:
    meta = json.loads((RAW / "meta.json").read_text())
    items: list[dict] = []
    msgs: list[dict] = []
    prompts: list[float] = []
    t = 0.0
    cwd = ""

    for n in range(meta["prompts"]):
        first = None
        last = 0.0
        blocks: dict[int, dict] = {}
        msg: dict | None = None
        tools: dict[str, dict] = {}
        for stamp, e in records(n):
            if first is None:
                first = stamp
            now = round(t + stamp - first, 2)
            last = now
            kind = e["type"]
            if kind == "session":
                cwd = e["cwd"]
            elif kind == "message_start" and e["message"]["role"] == "assistant":
                msg = {"t0": now, "tg": None, "t1": now}
                blocks = {}
            elif kind == "message_update" and msg is not None:
                ev = e["assistantMessageEvent"]
                if msg["tg"] is None:
                    msg["tg"] = now
                idx = ev.get("contentIndex")
                what = ev["type"]
                if what in ("thinking_start", "text_start"):
                    blocks[idx] = {"k": "think" if what == "thinking_start" else "text", "t0": now, "t1": now, "text": ""}
                    items.append(blocks[idx])
                elif what in ("thinking_delta", "text_delta", "toolcall_delta"):
                    # A block is over at its last token: pi sends the *_end records only when
                    # the whole message is final, which can be minutes later.
                    blocks[idx]["t1"] = now
                elif what in ("thinking_end", "text_end"):
                    blocks[idx]["text"] = ev["content"].strip("\n")
                elif what == "toolcall_start":
                    blocks[idx] = {"k": "tool", "name": ev["toolName"], "t0": now, "t1": now, "x1": now, "title": "", "body": []}
                    items.append(blocks[idx])
                elif what == "toolcall_end":
                    call = ev["toolCall"]
                    title, body = tool_view(call["name"], call.get("arguments") or {})
                    blocks[idx].update(x1=now, title=title, body=body)
                    if call["name"] == "bash":
                        # The length of the whole command: the folded one is typed at that pace.
                        blocks[idx]["len"] = len(str((call.get("arguments") or {}).get("command", "")))
                    tools[call["id"]] = blocks[idx]
            elif kind == "message_end":
                m = e["message"]
                if m["role"] == "user":
                    prompts.append(now)
                    items.append({"k": "user", "t0": now, "t1": now, "text": text_of(m["content"]).strip()})
                elif m["role"] == "assistant" and msg is not None:
                    u = m["usage"]
                    msg.update(t1=now, inp=u["input"], cache=u["cacheRead"], out=u["output"], ctx=u["totalTokens"])
                    if msg["tg"] is None:
                        msg["tg"] = now
                    if m.get("stopReason") == "error":
                        items.append({"k": "error", "t0": now, "t1": now, "text": str(m.get("errorMessage", "error"))})
                    msgs.append(msg)
                    msg = None
            elif kind == "tool_execution_end":
                item = tools.get(e["toolCallId"])
                if item is not None:
                    result = text_of(e["result"].get("content", []))
                    item["x1"] = now
                    if e.get("isError"):
                        item["err"] = True
                        item["tail"] = folded(result, BASH_LINES)
                    elif item["name"] == "read":
                        item["tail"] = folded(result, READ_LINES)
                    elif item["name"] == "bash":
                        item["tail"] = folded(result, BASH_LINES) or [["dim", "(no output)"]]
                    elif item["name"] == "edit":
                        diff = (e["result"].get("details") or {}).get("diff")
                        if isinstance(diff, str) and diff.strip():
                            item["done"] = [
                                [{"+": "add", "-": "del"}.get(line[:1], "ctx"), line] for line in diff.rstrip("\n").split("\n")
                            ]
            elif kind == "compaction_start":
                items.append({"k": "compact", "t0": now, "t1": now, "reason": e.get("reason", "")})
            elif kind == "compaction_end":
                item = next(i for i in reversed(items) if i["k"] == "compact")
                result = e.get("result") or {}
                item.update(
                    t1=now,
                    before=result.get("tokensBefore", 0),
                    after=result.get("estimatedTokensAfter", 0),
                    text=str(result.get("summary", e.get("errorMessage", ""))).strip(),
                )
        assert first is not None, n
        if msg is not None:
            # The stream stops inside a request: its half-made blocks are not shown.
            unfinished = {id(b) for b in blocks.values()}
            items[:] = [i for i in items if id(i) not in unfinished]
        t = round(last + PAUSE_S, 2)

    items.sort(key=lambda i: i["t0"])
    session = {
        "pi": meta["pi"],
        "model": meta["model"],
        "ctxWindow": meta["ctxWindow"],
        "cwd": cwd,
        "total": t,
        "pause": PAUSE_S,
        "totalOut": sum(m["out"] for m in msgs),
        "prompts": prompts,
        "items": items,
        "msgs": msgs,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(session, ensure_ascii=False, separators=(",", ":")) + "\n")

    print(f"{OUT.relative_to(HERE.parents[2])}: {OUT.stat().st_size} bytes, {t:.0f} s, {len(msgs)} requests, {session['totalOut']} tokens out")
    for n, start in enumerate(prompts):
        end = prompts[n + 1] if n + 1 < len(prompts) else t
        mine = [i for i in items if start <= i["t0"] < end and i["k"] != "user"]
        print(f"  prompt {n} ({end - start:.0f} s): " + " ".join(i.get("name", i["k"]) for i in mine))


if __name__ == "__main__":
    main()
