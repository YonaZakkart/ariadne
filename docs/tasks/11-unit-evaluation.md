# Task 11 — Unit, evaluation and cache

**Status**: Pending
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Yona
**Branch**: `hito-2/unidad-evaluacion`
**Depends on**: T07, T10

## Objective

A complete learning unit: adapted explanation, two exercises of distinct
formats, confidence declaration, grading and a deterministic Mentor response.

## Scope

- [ ] Unit endpoint that combines the Teacher and Examiner output.
- [ ] Deterministic grading for `mcq` and `predict_output`.
- [ ] Critic grading for `open_explanation` and `code_write`.
- [ ] Confidence declaration required before the result.
- [ ] Mastery update after each attempt.
- [ ] Misconception resolution when a later answer is correct.
- [ ] Cache: `content/lessons-cache.json` with the demo units in both languages.
- [ ] Fallback: if the provider returns `null`, serve the cache; if there is no
  cache, serve static text.
- [ ] `/api/attempt` response with `next.action`, `next.conceptId`,
  `next.thread` and `next.message`.

## Out of scope

- Unit screen (T13).
- Map (T14).

## Acceptance criteria

- [ ] The lesson streams and is visible progressively.
- [ ] Two correct answers of distinct formats with high confidence produce
  `mastered`.
- [ ] A failure with a label returns the correct thread.
- [ ] With both keys invalid, the lesson is served from cache.
- [ ] The deterministic attempt responds in under 300 ms.

## Verification

```bash
pnpm test -- domain
pnpm smoke:ai
```

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/arquitectura/05-ai-layer.md`
