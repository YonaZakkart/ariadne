# T17 headers in fixture mode

The mock API preserves the existing response bodies and local behavior.
`X-Groq-API-Key` is not used: fixture mode never calls external providers.
Session deletion is already local/idempotent, so fixtures do not create server
deletions or expose `X-Session-Delete-Token`. Real header/retry behavior is
covered by the API client and session route tests.
