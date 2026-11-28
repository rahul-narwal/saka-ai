# Requirements

## Functional requirements

| ID | Requirement | MVP |
|---|---|---|
| FR-01 | Draggable, always-on-top companion and expandable chat | Yes |
| FR-02 | Explicit selected-region capture with visible state | Yes |
| FR-03 | OCR and contextual explanation of approved captures | Yes |
| FR-04 | Search only folders the user explicitly adds | Yes |
| FR-05 | Cite file path and matching snippet for results | Yes |
| FR-06 | Preview and confirm open-file / launch actions | Yes |
| FR-07 | Inspectable local action and permission history | Yes |
| FR-08 | Voice, semantic retrieval, guided highlighting, workflows | Later |

## Non-functional requirements

- Windows 10/11 first; no administrator privileges for normal operation.
- Capture, indexing, microphone, and actions are opt-in and observable.
- Expensive work must not block the renderer UI.
- Privileged operations cross a narrow, validated IPC boundary.
- Store only needed data; support clearing history, indexes, and permissions.
- Log security decisions without logging screen/document content by default.
