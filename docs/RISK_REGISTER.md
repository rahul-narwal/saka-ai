# Risk register

| Risk | Likelihood | Impact | Mitigation | Owner/status |
|---|---|---|---|---|
| Scope exceeds one month | High | High | Protect core path; defer stretch scope | Solo developer / open |
| Sensitive data leaks via capture/provider | Medium | High | Consent, minimization, local OCR option, no hidden retention | Open |
| Prompt injection causes unsafe action | Medium | High | Untrusted-data boundary, typed allowlist, confirmation | Open |
| Electron misconfiguration | Medium | High | Isolation/sandbox/CSP checklist and review | Open |
| OCR inaccurate or slow | Medium | Medium | Benchmark early; show uncertainty and source | Open |
| Windows overlay/accessibility issues | Medium | Medium | Test target Windows versions and keyboard controls | Open |
| Public evidence exposes private data | Medium | High | Ignore raw logs; sanitizer + mandatory human review | Open |
| API cost/availability | Medium | Medium | Provider abstraction, budget caps, local fallback | Open |
