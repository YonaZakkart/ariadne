# Task 10 — AI layer

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Yona
**Branch**: `hito-2/capa-ia`
**Depends on**: T03, T07

## Objective

Turn the provider chain into a real teaching, exercise and grading layer with
structured output, validated schemas, prompt budgets and fallbacks.

## Scope

- [x] `src/ai/provider.ts` with `generateStructured` and `streamLesson` over
  Groq → Gemini.
- [x] `isRetryable`: 429, 5xx and timeouts move to the next provider; a schema
  or 400 error gets one retry on the same provider with the previous error.
- [x] `src/ai/schemas.ts` with `ExerciseSchema`, `UnitSchema`,
  `CriticVerdictSchema` and `ProfileSchema`.
- [x] Validation of `misconception` against `allowedMisconceptions`, plus
  `correct` and `score` derived from the rubric.
- [x] `src/ai/prompts/teacher.ts` — explanation + deterministic exercise A +
  open exercise B + rubric.
- [x] `src/ai/prompts/critic.ts` — criterion-by-criterion verdict.
- [x] `src/ai/prompts/profile.ts` — `goalTag` + one-sentence summary.
- [x] `src/ai/budget.ts` with per-session and per-day counters.
- [x] `scripts/smoke-ai.ts --unit 10` generates a real unit and prints it
  validated.

## Out of scope

- Unit, lesson, exercise and attempt endpoints (T11).
- Lesson cache and static fallback (T11).
- Unit screen (T13).
- Map (T14).

## Acceptance criteria

- [x] `pnpm smoke:ai --unit 10` generates a valid unit with two distinct
  formats.
- [x] A misconception label outside the allowed list is discarded and stored as
  `null`.
- [x] With an invalid Groq key, the call moves to Gemini without throwing.
- [x] Prompts stay under roughly 1,500 input tokens (measured at 487 for
  concept 10).

## Verification

```bash
pnpm smoke:ai --unit 10
GROQ_API_KEY=invalid pnpm smoke:ai --unit 10
pnpm test -- ai
```

Results on 2026-12-13:

- `pnpm smoke:ai --unit 10` → valid unit (`mcq` + `open_explanation`), ~487
  prompt tokens, provider Gemini after 3 attempts.
- `GROQ_API_KEY=invalid... pnpm smoke:ai --unit 10` → Gemini without an
  exception, 2 attempts.
- `pnpm test`: 24 files, 160 tests.
- `pnpm typecheck`, `pnpm lint` and `pnpm build` pass.

## Notes

- The Teacher and Examiner share one call; the Critic gets its own call.
- If the model returns the same format for A and B, the schema rejects it and
  the retry includes the validation error.
- Prompts are versioned in the repository; a prompt change is its own commit.
- `generateObject` is deprecated in AI SDK 7 but still functional; the wrapper
  can move to `generateText` with `Output.object` later without changing the
  public interface.

## References

- `docs/arquitectura/05-ai-layer.md`
- `docs/adr/05-ai-provider-groq-gemini.md`
- `docs/adr/06-ai-four-roles-deterministic-coordinator.md`
- `docs/adr/09-degradation-chain.md`
