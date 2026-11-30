# Feature status

Status describes code present on the current branch, not an assertion that every feature has been verified on every machine. The master specification is aspirational.

| Feature | Status | Verification and remaining work |
|---|---|---|
| Companion | Partial | Compact assistant and full-workspace modes share the current conversation and draft. Desktop tests cover mode switching and privacy navigation. Conversation history is session-only; microphone input, accounts, persistent upload history and multi-monitor behavior remain incomplete. |
| OpenAI text | Experimental | Simulated streaming test exists. Native credential entry and a live paid response have not been verified; explicit user consent and configured API billing are required. |
| Ollama text | Partial | A real qwen3:1.7b response and model-selected Finder call passed on this Windows machine with a temporary document. Other models and follow-up clipboard actions remain unverified. |
| Vision | Partial | Local model can request permission-gated display OCR. A real model and OCR selected a synthetic code line in a desktop integration test; real desktop selection and non-English OCR remain unverified. OpenAI image support remains experimental. |
| Finder | Partial | Approved-folder filename and multi-term content search supports common source code, text, JSON, HTML and CSV with basic ranking. Size and UTC modified-date filters are enforced in the main process. PDF/DOCX/Excel extraction and stronger protection against concurrent path replacement remain outstanding. |
| Voice | Partial | System text-to-speech exists. Microphone recording and speech-to-text are unavailable. |
| Shield | Partial | Permissions, external-request confirmation, SQLite audit and a stop control exist. Comprehensive scoped enforcement and cancellation of every operation are outstanding. |
| Agent Finder | Partial | Real qwen3:1.7b selected Finder and returned a synthetic document through desktop chat; folder selection was stubbed. OpenAI and clipboard follow-up remain unverified. |
| Visual Guide | Experimental | Temporary click-through OCR-line annotations render on Windows and passed a synthetic-screen test with the real local model. Scrolling and window movement are not tracked; targets expire and must be visually checked. |
| Windows application launching | Experimental | Local agent can request confirmed Notepad or Calculator launch when permission is enabled. A real hidden Notepad process and simulated model-selected action were tested separately; native confirmation and the resulting window are not verified end to end. |
| Other agent actions, browser integrations and memory | Not implemented | Requires separately scoped implementation and verification. |

No raw logs, screenshots or API credentials belong in this document.
