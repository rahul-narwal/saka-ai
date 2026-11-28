#!/usr/bin/env python3
"""Generate a local evidence manifest for review; it does not publish anything."""
from __future__ import annotations

import csv
from datetime import datetime, timezone
from pathlib import Path

def main() -> int:
    root = Path(__file__).resolve().parents[1]
    register = root / "evidence" / "SESSION_REGISTER.csv"
    rows = list(csv.DictReader(register.open(encoding="utf-8", newline="")))
    manifest = root / "evidence" / "local" / "EVIDENCE_MANIFEST.md"
    lines = ["# Local evidence manifest", "", f"Generated: {datetime.now(timezone.utc).isoformat()}", "", f"Registered sessions: {len(rows)}", "", "## Review state", ""]
    for row in rows:
        lines.append(f"- {row['session_date']} — {row['phase']}: {row['human_review_status']} (commit: {row['related_commit']})")
    lines.extend(["", "This manifest is local-only and is not evidence of publication approval.", ""])
    manifest.write_text("\n".join(lines), encoding="utf-8")
    print(f"Generated local manifest: {manifest}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
