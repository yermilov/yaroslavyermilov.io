#!/usr/bin/env python3
"""Turns the captured pi event streams into the ones committed under raw/.

    python3 slim.py <capture dir> <number of prompts>

A capture is pi's `--mode json` output, each line prefixed with the wall-clock second it arrived.
Kept: every record, in order, with its time. Dropped, because the stream already holds them:
the cumulative `usage` on each streamed token (the final one is on `message_end`) and the copies of
whole messages that `turn_end` and `agent_end` repeat. Changed: the name of the local account, which
shows up in `ls -l` output, is replaced with "user".
"""

from __future__ import annotations

import getpass
import gzip
import json
import sys
from pathlib import Path

RAW = Path(__file__).resolve().parent / "raw"


def main() -> None:
    capture, count = Path(sys.argv[1]), int(sys.argv[2])
    account = getpass.getuser()
    for n in range(count):
        lines = []
        for line in (capture / f"events-{n}.jsonl").read_text(encoding="utf-8").split("\n"):
            if not line:
                continue
            stamp, _, body = line.partition("\t")
            e = json.loads(body)
            if e["type"] == "message_update":
                e.pop("usage", None)
            elif e["type"] == "turn_end":
                e.pop("message", None)
                e.pop("toolResults", None)
            elif e["type"] == "agent_end":
                e.pop("messages", None)
            body = json.dumps(e, ensure_ascii=False, separators=(",", ":"))
            lines.append(f"{stamp}\t{body.replace(account, 'user')}\n")
        with gzip.GzipFile(RAW / f"events-{n}.jsonl.gz", "wb", mtime=0) as f:
            f.write("".join(lines).encode("utf-8"))
        (RAW / f"prompt-{n}.txt").write_text((capture / f"prompt-{n}.txt").read_text())
        print(f"events-{n}: {len(lines)} records")


if __name__ == "__main__":
    main()
