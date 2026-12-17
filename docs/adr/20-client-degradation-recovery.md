# ADR 20 — Recover current local-first flow without replaying learner attempts

**Date**: 2026-12-16
**Status**: Accepted
**Context**: The authorized T17 follow-up must preserve the current frontend.
Its curriculum progress/profile/history live locally; the server operation
initiated by settings is anonymous-session deletion. Tutor AI endpoints still
need a request-scoped personal-key path when shared quota is exhausted.

## Decision

Retain local progress storage without uploading snapshots, names or photos.
Queue only idempotent server-deletion intents in sessionStorage. Bind each
intent to the original session UUID capability returned by session creation,
never to an ambient cookie during retry. A failed deletion returns this token
in `X-Session-Delete-Token`; the same optional header authorizes its replay,
including without a cookie. The initial request uses a remembered token when
available. Explicit replay returns 204 even when absent and never clears
another session's cookie. Unknown offline capabilities are not guessed.

Personal Groq keys live in sessionStorage and `X-Groq-API-Key` headers to the
three existing same-origin AI routes. Validate 16–256 printable ASCII characters
at the server, use a request-scoped Groq client, bypass shared allowance and
disable shared Gemini fallback. Do not store keys server-side or log them.
Existing session authorization and response bodies remain compatible.

## Alternatives and consequences

Replaying arbitrary POST attempts risks duplicate grading/writes and requires
a separate idempotency contract. Uploading current profile snapshots changes
the privacy model and curriculum-to-domain mapping. Neither is part of T17.
The deletion header carries the same opaque bearer capability as the existing
anonymous session; protect it from logs/URLs. Reset removes local keys/profile
but retains queued cleanup. The queue is tab-scoped and lost on close, which
the visible pending notice explains. Fixture mode makes no provider calls.

The initial contract remains in ADR 17 and the tutor contract in ADR 18; this
is their additive T17 header extension. Mock bodies remain unchanged and header
semantics are documented in `src/frontend/services/api/mocks/README.md`.
