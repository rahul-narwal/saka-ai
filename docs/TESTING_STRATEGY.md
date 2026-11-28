# Testing strategy

1. Unit-test permission transitions, path containment, IPC schemas, action preview/confirmation, and evidence sanitization.
2. Integration-test capture request → permission gate → OCR adapter with synthetic non-sensitive fixtures.
3. Test finder indexing only against temporary fixtures; verify citations and removal of an approved root.
4. Run Electron smoke tests for companion visibility, keyboard navigation, capture indicator, and emergency stop.
5. Manually test Windows 10/11, multiple monitors, scaling, tray behavior, and failure states.
6. Run secret scanning and inspect the staged diff before every public push.

No result is reported as verified unless output is recorded in evidence or the relevant commit.
