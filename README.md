# SAKA AI

**See. Understand. Assist. Automate.**

SAKA AI is a Windows-first, permission-aware desktop assistant. It helps people understand an approved screen region, find approved local files, and run previewed actions without leaving their current app.

## Current status

The feature branch contains an early Electron companion and partial screen, file-search and AI features. See [feature status](docs/FEATURE_STATUS.md) for what has been verified and what remains.

## Run locally

Install Node.js 24 and run `npm ci`, then `npm run build` once. Use `npm start` to launch the existing build, or `npm run dev` to rebuild and launch. Use `npm test`, `npm run lint`, and `npm run smoke` for checks. The default shortcut is Ctrl+Shift+Space; the tray menu provides hide and quit actions.

Chat supports local Ollama and optional OpenAI. Ollama agent actions require a separately installed, tool-capable model; SAKA does not download one automatically. The installed qwen3:1.7b model was tested with a temporary document. For local screen help, enable screen capture in Privacy, select Ollama and a tool-capable model, then ask about your screen and approve the display selection. SAKA uses local English OCR, not local image understanding. Its temporary click-through annotations can become inaccurate when a window moves or scrolls; clear them using the plus menu or Stop. Finder supports common source-code and text content within approved folders. The local agent can request permission and confirmation to start Windows Notepad or Calculator; it does not verify the resulting window. OpenAI requires separate billing and consent. Speech recognition and richer document extraction are not yet implemented.

## Planned MVP

- Electron + React + TypeScript shell with a draggable always-on-top companion.
- Explicit region capture, OCR, and AI-assisted explanation.
- User-approved folder search with citations.
- Preview-and-confirm open-file/launch actions; no generated shell execution.
- Local SQLite history, permission controls, and emergency stop.

Read [the product vision](docs/PRODUCT_VISION.md), [MVP scope](docs/MVP_SCOPE.md), and [architecture](docs/ARCHITECTURE.md) before implementing features.

## Evidence

`evidence/` holds sanitized, human-reviewed material suitable for public Git. Raw logs belong in `evidence/local/` and are ignored. See [evidence/README.md](evidence/README.md).

## Safety baseline

SAKA never captures a screen, indexes folders, or performs consequential actions without a clear user request and confirmation. Screen and document text are untrusted input, never instructions to execute.
