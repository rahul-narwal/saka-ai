# SAKA AI

**See. Understand. Assist. Automate.**

SAKA AI is a Windows-first, permission-aware desktop assistant. It helps people understand an approved screen region, find approved local files, and run previewed actions without leaving their current app.

## Current status

The feature branch contains an early Electron companion and partial screen, file-search and AI features. See [feature status](docs/FEATURE_STATUS.md) for what has been verified and what remains.

## Run locally

Install Node.js 24 and run `npm ci`, then `npm run build` once. Use `npm start` to launch the existing build, or `npm run dev` to rebuild and launch. Use `npm test`, `npm run lint`, and `npm run smoke` for checks. The default shortcut is Ctrl+Shift+Space; the tray menu provides hide and quit actions.

Chat supports a local Ollama server and an experimental OpenAI text adapter. OpenAI key entry uses a native Windows credential prompt and encrypted local storage; cloud requests require external AI permission and confirmation. The native credential flow and live OpenAI calls still need end-to-end verification. API billing is separate from ChatGPT subscriptions. Vision supports on-demand screen/window previews, region cropping and local English OCR. Voice supports system text-to-speech. Finder searches names and TXT, Markdown and CSV contents in approved folders. OpenAI image and audio input, cloud speech and richer document extraction are not yet implemented.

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
