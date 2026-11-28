# Decision log

| ID | Date | Decision | Rationale | Status |
|---|---|---|---|---|
| D-001 | 2026-11-28 | Build a single Electron application first | The MVP needs Windows overlay/tray APIs without unnecessary services. | Accepted |
| D-002 | 2026-11-28 | Keep privileged operations in Electron main behind typed IPC | Limits renderer authority and makes actions auditable. | Accepted |
| D-003 | 2026-11-28 | Start finder with approved-root filename/text search | It is demonstrable and verifiable without premature embedding complexity. | Accepted |
| D-004 | 2026-11-28 | Forbid arbitrary AI-generated terminal commands | Model output and screen text are untrusted; typed previewed actions are safer. | Accepted |
| D-005 | 2026-11-28 | Keep raw evidence out of Git and require review of sanitized candidates | Screenshots/logs can expose sensitive data; automation cannot prove safe publication. | Accepted |
