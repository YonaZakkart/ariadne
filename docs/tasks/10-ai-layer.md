# Task 10 — AI layer

**Status**: Pending
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Yona
**Branch**: `hito-2/capa-ia`
**Depends on**: T08

## Objective

Turn the provider chain into a real teaching, exercise and grading layer with
structured output, budgets and fallbacks.

## Scope

- [ ] `src/ai/schemas.ts` with `ExerciseSchema`, `UnitSchema` and
  `CriticVerdictSchema`.
- [ ] `src/ai/prompts/teacher.ts` producing one unit (explanation + two exercises
  of distinct formats).
- [ ] `src/ai/prompts/critic.ts` grading open answers criterion by criterion.
- [ ] `src/ai/prompts/profile.ts` classifying the goal and summarising the
  diagnostic.
- [ ] `src/ai/budget.ts` with per-session and per-day counters.
- [ ] Server-side validation of misconception labels against
  `allowedMisconceptions`.
- [ ] Streaming lesson endpoint and parallel exercise endpoint.
- [ ] Cache lookup and static fallback.

## Out of scope

- Unit screen (T13).
- Map (T14).

## Acceptance criteria

- [ ] The lesson streams and is visible progressively with `curl -N`.
- [ ] Two correct answers of distinct formats with high confidence leave the
  concept in `mastered`.
- [ ] A failure with a label returns `next.action = "thread"` and the correct
  path.
- [ ] With both keys invalid, the lesson is served from cache and the endpoint
  returns 200.
- [ ] No invalid LLM object reaches the UI.

## Verification

```bash
pnpm smoke:ai
curl -N -X POST http://localhost:3000/api/unit/10/lesson
pnpm eval:critic
```

## References

- `docs/arquitectura/05-capa-ia.md`
- `docs/adr/05-ai-provider-groq-gemini.md`
- `docs/adr/06-ai-four-roles-deterministic-coordinator.md`
