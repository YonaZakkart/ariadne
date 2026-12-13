# ADR 09 — Mandatory degradation chain; no visible 500

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The demo depends on external services with free quotas. A quota
error or a network failure during judging would be worse than a simpler answer.

## Decision

Every external dependency has a fallback:

```text
Groq → Gemini → lessons cache → static text
Neon → localStorage session + retry queue
```

No endpoint returns a 500 with a stack trace. A failure degrades the experience;
it does not break it.

## Rationale

- The demo must survive an expired key, a quota error or a cold database.
- The fallbacks are also a quality feature: the app keeps working offline.
- The UI can show a discreet source or local-mode indicator.
- The rules are testable before recording the video.

## Alternatives Considered

- **Fail fast and show an error page**: honest, but unacceptable in a two-minute
  demo.
- **Only a cache**: cheaper, but the adaptive part would disappear.
- **Retry forever**: wastes the quota and hides the real problem.

## Consequences

- `ai/provider.ts` classifies errors and walks the provider chain.
- The content cache is a first-class, hand-reviewed artifact.
- The local mode keeps progress in `localStorage` and retries writes.
- Four degradation tests are required before delivery.

## References

- `docs/arquitectura/08-degradation-limits.md`
- `docs/adr/05-ai-provider-groq-gemini.md`
