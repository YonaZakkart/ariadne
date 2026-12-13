# ADR 14 — Primary model: `qwen/qwen3.8-27b` on Groq

**Date**: 2026-12-10
**Status**: Accepted
**Context**: ADR 05 fixed the provider chain without choosing a model. Groq's
free catalogue changes often, and the real cost is tokens, not only latency: the
free tier allows 200,000 tokens per day. A reasoning model that spends 131 tokens
to say "hello" consumes the demo quota five times faster than one that spends 24.

## Decision

- **Primary**: `qwen/qwen3.8-27b` on Groq.
- **Fallback**: `gemini-flash-lite-latest` on Google AI Studio.
- Both identifiers are environment variables (`GROQ_MODEL`, `GEMINI_MODEL`) with
  those defaults.

## Rationale

Measured with `pnpm smoke:ai` on 2026-12-10:

| Model | Text | Structured | Stream (first token) | Tokens |
| --- | --- | --- | --- | --- |
| `groq/qwen/qwen3.8-27b` | 327 ms | **603 ms** | 615 ms | **24** |
| `groq/openai/gpt-oss-20b` | 585 ms | 631 ms | 392 ms | 121 |
| `groq/openai/gpt-oss-120b` | 982 ms | 766 ms | 535 ms | 131 |
| `google/gemini-flash-lite-latest` | 925 ms | 1019 ms | 617 ms | 10 |
| `google/gemini-3.5-flash-lite` | 919 ms | 774 ms | 1278 ms | 10 |

- **Tokens**: `gpt-oss-*` are reasoning models and spend about 120 tokens before
  the first visible word.
- **Structured latency**: qwen is the fastest in the format used most.
- **Streaming**: 615 ms to the first token is inside the two-second goal.
- Gemini Flash-Lite uses only 10 tokens but is 1.7× slower in structured output;
  that is the right role for a fallback.

## Alternatives Considered

- **`gpt-oss-120b`**: more capable, three times the tokens and 1.6× slower. Kept
  as an escalation via `GROQ_MODEL`.
- **`gemini-3.5-flash-lite` as primary**: 1,278 ms to the first token, too slow
  for a streaming lesson.
- **Hard-coded model**: would require a deployment to change models when the
  quota runs out.

## Consequences

- Critic quality with a 27B model is unknown until the evaluation set exists;
  that is why `pnpm eval:critic` is mandatory.
- `GROQ_MODEL` allows a model change in Vercel without a deployment.
- Token budgets must stay generous if a reasoning model is used; a low
  `maxOutputTokens` returns empty text (gotcha 992).

## References

- `docs/adr/05-ai-provider-groq-gemini.md`
- `docs/arquitectura/05-ai-layer.md`
- `docs/gotchas/992-reasoning-models-empty-budget.md`
