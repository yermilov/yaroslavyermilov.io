#!/usr/bin/env python3
"""Builds the pi session replay shown beside the Offline Llama game.

    python3 apps/web/scripts/offline-llama-session/build.py

Reads raw/ (what was recorded while the local model wrote the game) and writes
src/components/lab/offline-llama/session.json.

What is RECORDED, and replayed as is:
  - every prompt given to pi (prompt-N.txt) and pi's final reply (reply-N.txt);
  - the game file after each of the seven pi runs (after-N.html);
  - the timing of every model request: prompt tokens, generated tokens and both
    durations, from llama-server's own log (llama-server-timing.txt), plus the
    wall-clock start and length of each run (runs.json).

What is NOT recorded: pi ran with --no-session, so the individual tool calls are
gone. They are RECONSTRUCTED here, and only as far as the records allow:
  - run 0 created the file, so its first request is shown as `write`, streaming
    the file that run left behind;
  - a ~40-token request followed by a prompt the size of the whole file is a
    `read` of that file;
  - a request followed by an 11-token tool result, in a run whose prompt dictates
    the syntax-check command, is that `bash` command coming back clean;
  - the difference between the file before and after a run is split, in order,
    over the remaining long requests in proportion to the tokens each generated,
    and shown as `edit` blocks (a run with no long request gives its change to the
    request just before the syntax check);
  - a request nothing can be said about is shown as "not recorded".
"""

from __future__ import annotations

import difflib
import json
import math
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = HERE / "raw"
OUT = HERE.parents[1] / "src" / "components" / "lab" / "offline-llama" / "session.json"

PI_STARTUP_S = 1.5  # pi launch → first request; not recorded, measured on a later run
CHECK_CMD = (
    "node -e \"const s=require('fs').readFileSync('index.html','utf8');"
    "new Function(s.split('<script>')[1].split('</script>')[0])\""
)
TIMING = re.compile(
    r"^(\d+)\.(\d+)\.(\d+)\.\d+ I slot print_timing: id \d+ \| task \d+ \| "
    r"(prompt eval|eval|total) time = ([\d.]+) ms / (\d+) tokens"
)
RELEASE = re.compile(r"I slot release: .*n_tokens = (\d+)")


def server_runs() -> list[list[dict]]:
    """One list of requests per llama-server start, times relative to that start."""
    runs: list[list[dict]] = []
    cur: dict = {}
    for line in (RAW / "llama-server-timing.txt").read_text().splitlines():
        if "llama_server: initializing" in line:
            runs.append([])
            continue
        m = TIMING.match(line)
        if m:
            end = int(m[1]) * 60 + int(m[2]) + int(m[3]) / 1000
            kind, ms, tok = m[4], float(m[5]) / 1000, int(m[6])
            if kind == "prompt eval":
                cur = {"pin": tok, "ps": ms}
            elif kind == "eval":
                cur.update(out=tok, gs=ms)
            else:
                cur.update(end=end, start=end - ms)
            continue
        m = RELEASE.search(line)
        if m and "end" in cur:
            cur["ctx"] = int(m[1])
            runs[-1].append(cur)
            cur = {}
    return runs


def diff_hunks(before: list[str], after: list[str]) -> list[list[list[str]]]:
    """Unified-diff hunks as display lines [class, text], numbered like pi's edit view."""
    width = len(str(max(len(before), len(after))))
    hunks = []
    for group in difflib.SequenceMatcher(None, before, after, autojunk=False).get_grouped_opcodes(2):
        lines: list[list[str]] = []
        for tag, i1, i2, j1, j2 in group:
            if tag == "equal":
                lines += [["ctx", f" {j1 + k + 1:>{width}} {after[j1 + k]}"] for k in range(j2 - j1)]
                continue
            if tag in ("replace", "delete"):
                lines += [["del", f"-{i1 + k + 1:>{width}} {before[i1 + k]}"] for k in range(i2 - i1)]
            if tag in ("replace", "insert"):
                lines += [["add", f"+{j1 + k + 1:>{width}} {after[j1 + k]}"] for k in range(j2 - j1)]
        hunks.append(lines)
    return hunks


def weight(hunk: list[list[str]]) -> int:
    return sum(len(text) for cls, text in hunk if cls != "ctx") or 1


def classify(step: int, reqs: list[dict], before: list[str], after: list[str]) -> None:
    last = len(reqs) - 1
    for i, r in enumerate(reqs):
        nxt = reqs[i + 1] if i < last else None
        if i == last:
            r["kind"] = "text"
            r["body"] = [["md", line] for line in (RAW / f"reply-{step}.txt").read_text().strip().splitlines()]
        elif step == 0 and i == 0:
            r["kind"], r["title"] = "write", "index.html"
            r["body"] = [["code", line] for line in after]
        elif step > 0 and r["out"] <= 64 and nxt and nxt["pin"] >= 3000:
            r["kind"], r["title"] = "read", "index.html"
            r["tail"] = [["out", line] for line in before[:6]] + [["dim", f"... ({len(before) - 6} more lines)"]]
        elif step > 0 and nxt and nxt["pin"] == 11:
            # Whatever the request's own length (it may think first), an 11-token result is the
            # syntax check coming back clean.
            r["kind"], r["title"] = "bash", CHECK_CMD
        elif step > 0 and r["out"] >= 150:
            r["kind"], r["title"], r["body"] = "edit", "index.html", []
        else:
            r["kind"] = "unknown"

    edits = [r for r in reqs if r["kind"] == "edit"]
    if step > 0 and not edits and before != after:
        # A run whose only change was too small for a long request (run 6, a one-line fix): the
        # edit has to precede the syntax check, so it is the request just before it.
        checks = [i for i, r in enumerate(reqs) if r["kind"] == "bash"]
        if checks and checks[0] > 0 and reqs[checks[0] - 1]["kind"] == "unknown":
            r = reqs[checks[0] - 1]
            r["kind"], r["title"], r["body"] = "edit", "index.html", []
            edits = [r]
    hunks = diff_hunks(before, after) if edits else []
    total_tok = sum(r["out"] for r in edits)
    total_w = sum(weight(h) for h in hunks)
    done_tok, done_w, idx = 0, 0, 0
    for n, r in enumerate(edits):
        done_tok += r["out"]
        final = n == len(edits) - 1
        while idx < len(hunks) and (final or (done_w + weight(hunks[idx]) / 2) / total_w <= done_tok / total_tok):
            if r["body"]:
                r["body"].append(["dim", "     ..."])
            r["body"] += hunks[idx]
            done_w += weight(hunks[idx])
            idx += 1
        if not r["body"]:
            r["kind"] = "unknown"
            del r["body"], r["title"]


def main() -> None:
    meta = json.loads((RAW / "runs.json").read_text())
    runs = server_runs()
    files = [(RAW / f"after-{n}.html").read_text().splitlines() for n in range(7)]

    # Where each pi run starts on its llama-server's clock: the first request of the first run on
    # that server fixes the offset, the recorded wall-clock starts place the others.
    anchors: dict[int, float] = {}
    steps, reqs_out, t = [], [], 0.0
    for n, run in enumerate(meta["steps"]):
        server = runs[run["serverRun"]]
        if run["serverRun"] not in anchors:
            anchors[run["serverRun"]] = server[0]["start"] - PI_STARTUP_S - run["start"]
        begin = run["start"] + anchors[run["serverRun"]]
        mine = [dict(r) for r in server if begin - 1 <= r["start"] < begin + run["secs"]]
        # The recorded lengths are whole seconds, so the last request may end a moment "after" one.
        assert mine and mine[-1]["end"] <= begin + run["secs"] + 3, (n, begin, mine[-1])
        # ...and every run keeps its finished reply on screen for at least a second.
        dur = max(run["secs"], math.ceil(mine[-1]["end"] - begin + 1))
        classify(n, mine, files[n - 1] if n else [], files[n])
        steps.append(
            {"t": round(t, 2), "dur": dur, "cwd": run["cwd"], "prompt": (RAW / f"prompt-{n}.txt").read_text().strip()}
        )
        for r in mine:
            item = {
                "step": n,
                "t0": round(t + r["start"] - begin, 2),
                "tg": round(t + r["start"] - begin + r["ps"], 2),
                "t1": round(t + r["end"] - begin, 2),
                "pin": r["pin"],
                "out": r["out"],
                "ctx": r["ctx"],
                "kind": r["kind"],
            }
            for key in ("title", "body", "tail"):
                if key in r:
                    item[key] = r[key]
            reqs_out.append(item)
        t += dur

    session = {"pi": meta["pi"], "model": meta["model"], "ctxWindow": meta["ctxWindow"], "total": t, "steps": steps, "reqs": reqs_out}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(session, ensure_ascii=False, separators=(",", ":")) + "\n")

    print(f"{OUT.relative_to(HERE.parents[2])}: {OUT.stat().st_size} bytes, {t:.0f} s, {len(reqs_out)} requests")
    for n in range(len(steps)):
        mine = [r for r in reqs_out if r["step"] == n]
        print(f"  run {n}: " + " ".join(f"{r['kind']}({r['out']})" for r in mine))


if __name__ == "__main__":
    main()
