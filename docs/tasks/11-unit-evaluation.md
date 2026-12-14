# Task 11 — Unit, evaluation and cache

**Status**: Completed (2026-12-14)
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Yona
**Branch**: `hito-2/unidad-evaluacion`
**Depends on**: T07, T10

## Objective

A complete learning unit: adapted explanation, two exercises of distinct
formats, confidence declaration, grading and a deterministic Mentor response.

## Scope

- [x] Unit endpoint that combines the Teacher and Examiner output.
- [x] Deterministic grading for `mcq` and `predict_output`.
- [x] Critic grading for `open_explanation` and `code_write`.
- [x] Confidence declaration required before the result.
- [x] Mastery update after each attempt.
- [x] Misconception resolution when a later answer is correct.
- [x] Cache: `content/lessons-cache.json` with the demo units in both languages.
- [x] Fallback: if the provider returns `null`, serve the cache; if there is no
  cache, serve static text.
- [x] `/api/attempt` response with `next.action`, `next.conceptId`,
  `next.thread` and `next.message`.

## Out of scope

- Unit screen (T13).
- Map (T14).

## Acceptance criteria

- [x] The lesson streams and is visible progressively.
- [x] Two correct answers of distinct formats with high confidence produce
  `mastered`.
- [x] A failure with a label returns the correct thread.
- [x] With both keys invalid, the lesson is served from cache.
- [x] The deterministic attempt responds in under 300 ms.

## Verification

```bash
pnpm test                 # evaluateAttempt, planPathAfterDecision, cache, wire schema
pnpm smoke:ai --unit 4    # Groq on the first attempt
curl -N -b jar -X POST localhost:3000/api/unit/4/lesson -d '{"locale":"es"}'
curl -b jar -X POST localhost:3000/api/unit/4/exercises -d '{"locale":"es"}'
curl -b jar -X POST localhost:3000/api/attempt -d '{"conceptId":4,"exerciseId":"A-4","answer":"[1, 2]","selfConfidence":"high"}'
```

Results (2026-12-14, local `next start` against Neon and the real providers):

| Criterion | Result |
| --- | --- |
| Lesson streams progressively | 132 chunks; first byte 0.43–1.39 s |
| Two formats, high confidence → `mastered` | `predict_output` + `code_write` → `mastered`, `advance` to 5, path 4 → done, 5 → active |
| Labelled failure → thread | Critic `m05` on concept 4 → `thread` to 3, thread `[4, 3]`, 3 becomes active |
| Both keys invalid → lesson from cache, `200` | `X-Content-Source: cache`; concept 10 → `static`; deterministic attempts still graded |
| Deterministic attempt < 300 ms | 0.25–0.31 s warm from a laptop (two Neon round trips over the internet) |
| Exercises < 6 s | Groq 2.4–4.5 s |

Decisions: `docs/adr/18-unit-attempt-contract.md`.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/arquitectura/05-ai-layer.md`
