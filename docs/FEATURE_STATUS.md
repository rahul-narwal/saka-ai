# Feature status

Status describes code present on the current branch, not an assertion that every feature has been verified on every machine. The master specification is aspirational.

| Feature | Status | Verification and remaining work |
|---|---|---|
| Companion | Partial | Electron smoke tests cover opening and collapsing. Dragging, multi-monitor behavior, transparent click-through and separate settings need manual verification or implementation. |
| OpenAI text | Experimental | Simulated streaming test exists. Native credential entry and a live paid response have not been verified; explicit user consent and configured API billing are required. |
| Ollama text | Experimental | Local tool calling and streaming are tested with simulated responses and real temporary files. No live tool-capable model was available; live verification remains outstanding. |
| Vision | Experimental | Capture, crop and local English OCR exist. Screenshot attachment to OpenAI is implemented with consent and simulated payload tests; live image analysis and visual guidance remain unverified or absent. |
| Finder | Partial | Approved-folder filename and TXT/Markdown/CSV content search are implemented; tests use synthetic files and a junction. Rich document extraction, filters and stronger protection against concurrent path replacement remain outstanding. |
| Voice | Partial | System text-to-speech exists. Microphone recording and speech-to-text are unavailable. |
| Shield | Partial | Permissions, external-request confirmation, SQLite audit and a stop control exist. Comprehensive scoped enforcement and cancellation of every operation are outstanding. |
| Agent Finder | Experimental | OpenAI and Ollama tool loops support approved-folder search and confirmed path copying. Model responses are simulated in tests; live model behavior and native clipboard follow-up remain unverified. |
| Other agent actions, browser integrations, memory and visual guide | Not implemented | Requires separately scoped implementation and verification. |

No raw logs, screenshots or API credentials belong in this document.
