# ADR 05 — Groq primary, Gemini fallback, cache last

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The demo depends on an LLM for lesson adaptation and open-answer
grading. A single provider or a single key is a single point of failure.

## Decision

Use a **provider chain**:

1. **Groq** as the primary provider.
2. **Google AI Studio (Gemini)** as the fallback.
3. **`content/lessons-cache.json`** as the last content fallback.
4. A minimal static text embedded in the code as the final fallback.

Adaption Labs is used only for offline content generation, never in the runtime.

## Rationale

- Two free tiers reduce the risk of a quota failure during judging.
- The cache keeps the demo working even with both keys invalid.
- Model identifiers are environment variables, so a quota problem is a
  configuration change, not a deployment.
- The UI can show a discreet source indicator without breaking the flow.

## Alternatives Considered

- **One provider only**: cheaper to build, unacceptable demo risk.
- **Self-hosted model**: too slow and too much work in eight days.
- **Runtime use of Adaption Labs**: adds a dependency and a second failure mode.

## Consequences

- `ai/provider.ts` implements `classifyError` and `withFallback`.
- A schema error gets one retry on the same provider; quota, 5xx and auth errors
  move to the next provider.
- Logs record the provider and the reason for the fallback, never student
  answers.
- The cache is reviewed by hand and versioned.

## References

- `docs/arquitectura/05-ai-layer.md`
- `docs/arquitectura/08-degradation-limits.md`
- `docs/adr/14-primary-model-qwen.md`
