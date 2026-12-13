# Task 03 — LLM connection and provider smoke test

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R00
**Suggested owner**: Yona
**Branch**: `hito-0/llm-connection`
**Depends on**: T01

## Objective

Verify now, not on delivery day, that the Groq and Gemini keys work, that the
model responds and how long it takes.

## Scope

- [x] Keys created in Groq and Google AI Studio.
- [x] `GROQ_API_KEY` and `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`.
- [x] `scripts/smoke-ai.ts` testing each candidate model in text, structured
  output and streaming.
- [x] `ai/provider.ts` with the chain, `classifyError` and `withFallback`.
- [x] `pnpm smoke:ai` script with `--env-file-if-exists=.env.local`.
- [x] Models configurable through `GROQ_MODEL` and `GEMINI_MODEL`.
- [x] Real account limits checked with the measurement table.

## Out of scope

- Real schemas and prompts (T10).
- Budget and counters (T10).

## Acceptance criteria

- [x] `pnpm smoke:ai` responds with the five models.
- [x] The real latency of each model from the team machine is known.
- [x] The chosen models are documented in ADR 14 and the AI layer document.
- [x] No key is in the repository or printed to the console.

## Verification

```bash
pnpm smoke:ai
```
