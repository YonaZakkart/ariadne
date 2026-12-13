# ADR 08 — Anonymous cookie session, no registration

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The product needs continuity between pages and reloads, but a login
flow would add scope and personal data. The hackathon judging does not require
accounts.

## Decision

Use an **anonymous session** identified by an `httpOnly` cookie. There is no
registration, login, email or profile. The session stores the goal, locale,
accessibility preferences, path and mastery state.

## Rationale

- Zero friction: the student starts learning immediately.
- No personal data means a simpler privacy story and no account support work.
- The cookie is enough for the demo and for the database schema.
- "Delete my data" can delete one session and cascade its rows.

## Alternatives Considered

- **Email magic link**: adds auth, email delivery and support.
- **OAuth**: same problem, plus provider configuration.
- **No persistence**: simpler, but reloads lose the session and the demo feels
  broken.

## Consequences

- `sessions.id` is generated on the server and never sent to the model.
- The cookie uses `Secure` and `SameSite=Lax` in production.
- The UI offers "Delete my data" and returns to the start.
- Progress also has a `localStorage` fallback when the database is unavailable.

## References

- `docs/arquitectura/02-data-model.md`
- `docs/arquitectura/08-degradation-limits.md`
