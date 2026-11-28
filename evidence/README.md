# Evidence pack

This folder supports an honest, reviewable record of project work. It does not replace source control, tests, or human judgment.

## Public material

- `MODEL_USAGE.md`: actual observed model/effort metadata and limitations.
- `SESSION_REGISTER.csv`: high-level, non-sensitive session index.
- `DECISION_LOG.md`: architecture and safety decisions.
- `lifecycle/`: curated milestone evidence after review.

## Private material

`local/`, `sessions/`, and `screenshots/` are Git-ignored because they can contain private screen/document/session material. Do not add real user data to fixtures.

## Workflow

1. Record factual session metadata with `scripts/record-session.ps1`.
2. Place any raw export in `evidence/local/`.
3. Run `scripts/sanitize-evidence.py` to create a candidate in `evidence/sessions/`.
4. A human checks the candidate for privacy, accuracy, and context before manually copying any approved summary to a tracked lifecycle file.
5. Run `scripts/generate-evidence.py` to produce a local manifest for review.

The scripts are guardrails, not a guarantee of anonymity. Never publish automatically.
