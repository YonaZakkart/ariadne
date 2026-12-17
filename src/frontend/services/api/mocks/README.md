# T17 headers in fixture mode

The mock API preserves the existing response bodies and local behavior.
`X-Groq-API-Key` is not used: fixture mode never calls external providers.
Session deletion is already local/idempotent, so fixtures do not create server
deletions or expose `X-Session-Delete-Token`. Real header/retry behavior is
covered by the API client and session route tests.

## Yoro

`src/frontend/services/yoro.ts` returns explicit static/unavailable chat and review responses when `NEXT_PUBLIC_USE_MOCKS=1`; it does not invoke providers or create server sessions. Code grading falls back to the worker output plus its conservative AST task check. Contracts and payload limits are documented in `docs/arquitectura/11-yoro-api.md`.
