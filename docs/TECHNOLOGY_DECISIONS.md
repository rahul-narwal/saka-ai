# Technology decisions

| Decision | Choice | Why |
|---|---|---|
| Desktop shell | Electron | Mature Windows tray/window APIs, overlay support, packaging ecosystem, and TypeScript reuse. Tradeoff: bundle size; keep dependencies lean. |
| UI | React + TypeScript | Structured UI and compile-time contracts for IPC data. |
| Privileged boundary | Electron main + preload `contextBridge` | Keeps Node/OS access out of web content; enable isolation and disable Node integration. |
| IPC | Typed, schema-validated channels | Auditable surface; reject unknown commands and unvalidated paths. |
| AI | Provider abstraction initially targeting an approved API | Centralizes disclosure, redaction, timeouts, and response validation. No key is committed. |
| Capture | Electron Desktop Capturer or Windows-native helper after evaluation | Supports explicit screen/window choice. Visible capture state is mandatory. |
| OCR | Start with local engine (Tesseract.js or native Tesseract evaluation) | Offline-capable and privacy-preserving; benchmark before locking dependency. |
| File extraction | Node libraries first; Python worker only where needed | Avoid a second runtime unless PDF/Office quality or isolation justifies it. |
| Search | Filename/text first; optional embeddings later | Delivers a verifiable MVP without model download or ranking complexity. |
| Persistence | SQLite via maintained Node binding | Single local file, transactional, portable, sufficient for history/configuration. |
| Actions | Typed allowlist with preview/confirmation | Safer than shell execution and easier to verify/audit. |
| Packaging | Electron Forge or Builder (choose during scaffold) | Windows installers and reproducible packaging. |
| Tests | Vitest plus Playwright/Electron smoke tests | Fast policy checks plus real desktop flow. |

Electron, React, TypeScript, Node.js, and SQLite are selected for the MVP. Python is deferred and may be introduced only as a narrow worker.
