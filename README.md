# SAKA AI

**See. Understand. Assist. Automate.**

SAKA AI is a Windows-first, permission-aware desktop assistant. It helps people understand an approved screen region, find approved local files, and run previewed actions without leaving their current app.

## Phase 01 status

The Phase 02 branch contains an early Electron desktop companion, local permission settings, and audit history. Screen, microphone, file and AI capabilities are not implemented.

## Run locally

Install Node.js 24 and run `npm ci`, then `npm run dev` to build and launch the desktop app. Use `npm run build`, `npm test`, `npm run lint`, and `npm run smoke` for checks. The default shortcut is Ctrl+Shift+Space; the tray menu provides hide and quit actions.

The chat can connect to an Ollama server at `127.0.0.1:11434`. Install and start Ollama separately, obtain a model under its own terms, then select it in Settings. Requests and conversation context are sent to that local server; conversation text is not saved by SAKA. Vision supports on-demand screen/window previews, region cropping and local English OCR. Voice supports system text-to-speech. Finder searches names and TXT, Markdown and CSV contents in approved folders. Cloud providers, image-model input, microphone input and richer document extraction are not yet implemented.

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
