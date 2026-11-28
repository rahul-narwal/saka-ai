#!/usr/bin/env python3
"""Create a pending-review evidence candidate; never publish automatically."""
from __future__ import annotations

import argparse
import re
from pathlib import Path

PATTERNS = [
    (re.compile(r"\b(?:gh[pousr]_|sk-[A-Za-z0-9_-]{16,}|AIza[A-Za-z0-9_-]{20,})\S*"), "[REDACTED_SECRET]"),
    (re.compile(r"(?i)(api[_ -]?key|token|password|secret)\s*[:=]\s*[^\s,;]+"), r"\1=[REDACTED]"),
    (re.compile(r"(?i)(C:\\Users\\)[^\\\s]+"), r"\1[REDACTED_USER]"),
]

def sanitize(text: str) -> str:
    for pattern, replacement in PATTERNS:
        text = pattern.sub(replacement, text)
    return text

def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Raw text evidence to sanitize")
    parser.add_argument("--output", type=Path, help="Candidate destination (default: evidence/sessions/<name>.sanitized.txt)")
    args = parser.parse_args()
    if not args.source.is_file():
        parser.error(f"source is not a file: {args.source}")
    root = Path(__file__).resolve().parents[1]
    output = args.output or root / "evidence" / "sessions" / f"{args.source.stem}.sanitized.txt"
    output.parent.mkdir(parents=True, exist_ok=True)
    header = "PENDING HUMAN REVIEW — do not publish until checked for privacy and accuracy.\n\n"
    output.write_text(header + sanitize(args.source.read_text(encoding="utf-8", errors="replace")), encoding="utf-8")
    print(f"Created pending-review candidate: {output}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
