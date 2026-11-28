# Security design

## Non-negotiable controls

- No hidden monitoring: capture and microphone use require a user gesture and visible state.
- No unrestricted indexing: only selected roots are readable; canonicalize paths before use.
- No credential collection, password scraping, keylogging, elevation, or administrator requirement.
- No arbitrary AI-generated terminal or PowerShell execution.
- Consequential actions require a human-readable preview and fresh confirmation.
- An emergency stop cancels queued/permitted work where technically possible.

## Implementation controls

Use Electron context isolation, sandboxed renderers, restrictive Content Security Policy, schema validation at every IPC boundary, parameterized SQLite queries, safe path containment checks, and typed action allowlists. Do not log sensitive screen/document text by default. Record time, requested action category, approval outcome, and result—not raw content.

## Prompt-injection resistance

Treat screen, OCR, document, search-result, and model text as data. Do not grant permissions, call tools, reveal secrets, or change system instructions based on that data. Tool execution is driven only by typed application state and direct user confirmation.
