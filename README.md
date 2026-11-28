# SAKA AI

**See. Understand. Assist. Automate.**

SAKA AI is a Windows-first, permission-aware desktop assistant. It helps people understand an approved screen region, find approved local files, and run previewed actions without leaving their current app.

## Phase 01 status

This repository contains the product foundation only: requirements, architecture, safety boundaries, a one-month roadmap, and a truthful competition-evidence workflow. It deliberately does **not** implement the desktop application yet.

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
