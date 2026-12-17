# ADR 18 — Unit and attempt contract

**Date**: 2026-12-14
**Status**: Accepted
**Context**: ADR 17 froze the initial flow and left the unit and attempt
endpoints to T11. The unit needs a streamed explanation, two exercises graded on
the server and an atomic update of attempt, mastery and path. The grading key
must not reach the client, and the demo must keep working without a model.

## Decision

| Method | Route | Input | Output |
| --- | --- | --- | --- |
| `POST` | `/api/unit/[conceptId]/lesson` | `{ locale?, readingMode, plainLanguage }` | `text/plain` stream + `X-Content-Source` |
| `POST` | `/api/unit/[conceptId]/exercises` | `{ locale?, readingMode, plainLanguage }` | `{ exerciseA, exerciseB, source }` |
| `POST` | `/api/attempt` | `{ conceptId, exerciseId, answer, selfConfidence, hintsUsed }` | `{ correct, feedback, misconception, mastery, next }` |

- **Exercises are stored on the server** in an additive `sessions.units` jsonb
  column, keyed by concept ID. The client receives `id`, `conceptId`, `format`,
  `prompt` and, for `mcq`, `options`; never `correct`, `referenceAnswer` or the
  rubric.
- **Content source chain**: Groq → Gemini → reviewed cache
  (`content/lessons-cache.json`, concepts 1–6 in ES and EN) → curated
  explanation. `source` (or the `X-Content-Source` header) reports which one
  served the content.
- **The lesson without a session** serves saved content only; only metered
  sessions call a model.
- **Grading**: `mcq` and `predict_output` in code; open formats by the Critic.
  If the Critic cannot answer, `/api/attempt` returns `503 AI_UNAVAILABLE` and
  writes nothing: an open answer is never guessed.
- **Atomic write**: attempt + mastery + path changes run in one Neon HTTP batch,
  which the driver executes as a single transaction.
- **Path change**: `advance` closes the concept and opens the next; `thread` and
  `review` open the prerequisite, inserting it before the failed concept when it
  is not on the path; `repeat` keeps the concept active.
- New stable error codes: `CONCEPT_NOT_FOUND`, `EXERCISE_NOT_FOUND`,
  `AI_UNAVAILABLE`, `AI_LIMIT_REACHED`.

## Rationale

- Server-side exercises keep the mastery rule honest: the answer key is not one
  devtools tab away.
- A jsonb column avoids a new table for per-session, per-concept data that is
  replaced on every regeneration.
- Lesson and exercises are separate requests so the explanation starts in about
  a second while the exercises generate in parallel (two model calls per unit
  instead of one; the 40-call session budget covers it).
- Concepts 1–6 open every derived path, so caching them covers the demo in both
  languages.

## Alternatives Considered

- **Send the full exercise to the client and the client posts it back**: no
  storage, but the answer key is exposed and the client could tamper with it.
- **A signed token with the exercise**: no storage and tamper-proof, but it
  needs a new secret and still sends the answer in a decodable payload.
- **One model call for explanation and exercises**: one call fewer, but the
  explanation cannot stream until the whole JSON is ready.
- **Keyword grading as Critic fallback**: always answers, but it would award
  mastery on guesses.

## Consequences

- Migration `0002_chemical_spiral.sql` adds `sessions.units` (nullable). It was
  applied before merging so `main` stays deployable.
- `/api/attempt` needs `/api/unit/[conceptId]/exercises` first; otherwise it
  answers `404 EXERCISE_NOT_FOUND`.
- Without models, open answers cannot be graded; the UI must show the
  `AI_UNAVAILABLE` message and let the student retry.

## References

- `docs/adr/17-api-contract.md`
- `docs/tasks/11-unit-evaluation.md`
- `docs/arquitectura/05-ai-layer.md`, `08-degradation-limits.md`

Compatible T17 request-header extensions are documented in [ADR 20](20-client-degradation-recovery.md); existing request and response bodies remain unchanged.
