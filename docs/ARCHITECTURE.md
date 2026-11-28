# Architecture

## Recommended shape

One Electron desktop application, not microservices. The Electron main process owns OS access; a React/TypeScript renderer presents the companion UI; a narrow preload bridge exposes validated, typed requests. SQLite is local persistence. A small Python worker is optional only for OCR/document extraction libraries that are materially better than Node alternatives; it communicates over authenticated local stdio with typed JSON, never a network port.

```text
React renderer (untrusted UI)
  -> contextBridge typed requests
Electron main (permission gate, audit, action allowlist)
  -> capture/OCR worker | finder/indexer | SQLite | approved OS actions
  -> optional AI provider adapter (only after disclosure/consent)
```

## Trust boundaries

- Renderer has no Node integration and cannot invoke arbitrary IPC channels.
- Main validates schemas, permission state, allowed roots, action parameters, and confirmation tokens.
- OCR, file text, and model responses are untrusted. They may inform a recommendation but cannot authorize tools.
- The action executor accepts typed commands from an allowlist, not shell strings.
- Provider calls use an adapter that makes data disclosure visible and minimizes payloads.

## Initial data model

`permissions`, `approved_roots`, `search_index_metadata`, `conversations`, and `action_history`. Content/capture storage is off by default; retention is explicit and user-clearable.
