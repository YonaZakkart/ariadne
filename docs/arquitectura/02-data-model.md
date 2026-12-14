# Data model

**Last updated**: 2026-12-13
**Engine**: Neon Postgres (`@neondatabase/serverless`)
**ORM**: Drizzle

## 1. Principle

**Pedagogical content is static.** The concept graph, diagnostic bank,
misconception taxonomy and lesson cache live in `src/content/*.json`, versioned
in the repository.

The database stores only **the state of a student session**: what they asked for,
which path they received, what they demonstrated and what they attempted.

The API now stores the session, the diagnostic state and the path in the
database. The current lesson UI is still local-first: lesson progress is stored
in `localStorage` (`ariadne.progress.v1`). The database schema is ready for the
server-backed unit and attempt flow.

## 2. Schema

### `sessions`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | Server-generated, sent in an `httpOnly` cookie |
| `created_at` | `timestamptz` | `default now()` |
| `locale` | `text` | `es` or `en`, default `es` |
| `profile` | `jsonb` | `{ goalTag, goalText, level, summary }` |
| `a11y` | `jsonb` | `{ readingMode, plainLanguage, voice }` |
| `diagnostic` | `jsonb` | `{ answers, startedAt, completedAt? }`; adaptive diagnostic state |
| `ai_calls` | `int` | Call counter, default 0 |
| `deleted_at` | `timestamptz` | Optional soft delete |

### `path_items`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | |
| `session_id` | `uuid` FK | `on delete cascade` |
| `concept_id` | `int` | References `concepts.json` |
| `position` | `int` | Topological order |
| `status` | `text` | `pending`, `active`, `done` or `skipped` |

Index: `(session_id, position)`.

### `mastery`

| Column | Type | Notes |
| --- | --- | --- |
| `session_id` | `uuid` FK | `on delete cascade` |
| `concept_id` | `int` | |
| `status` | `text` | `unknown`, `seen`, `practicing`, `mastered`, `shaky` |
| `correct_count` | `int` | Total correct answers |
| `formats` | `text[]` | Formats answered correctly |
| `last_confidence` | `text` | `high` or `low` |
| `last_hints_used` | `int` | Hints used in the last attempt; default 0 |
| `unresolved_misconceptions` | `text[]` | Pending labels |
| `last_evidence_at` | `timestamptz` | |

Composite PK: `(session_id, concept_id)`.

### `attempts`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | |
| `session_id` | `uuid` FK | `on delete cascade` |
| `concept_id` | `int` | |
| `exercise_id` | `text` | Generated exercise ID |
| `format` | `text` | `predict_output`, `mcq`, `open_explanation`, `code_write` |
| `answer` | `text` | Student answer |
| `correct` | `boolean` | |
| `hints_used` | `int` | Default 0 |
| `self_confidence` | `text` | `high` or `low` |
| `misconception` | `text` | Nullable; validated against the taxonomy |
| `critic` | `jsonb` | Full Critic verdict |
| `created_at` | `timestamptz` | `default now()` |

Index: `(session_id, created_at desc)`.

## 3. Diagram

```text
sessions 1 ──────< path_items
    │
    ├────────────< mastery
    │
    └────────────< attempts

concepts.json ──(concept_id)──► path_items / mastery / attempts
misconceptions.json ──(id)────► attempts.misconception
```

There is no user table, no content table and no lesson-cache table.

## 4. Invariants

1. `mastery.concept_id` always exists in `concepts.json`.
2. `attempts.misconception` is `null` or one of the 12 labels.
3. `attempts.format` is one of the four enum values.
4. `path_items.position` is unique per session.
5. No row contains personal data: no name, email, IP or user agent.
6. `sessions.id` is never included in a model prompt.

## 5. Migrations

- `pnpm db:generate` writes SQL to `drizzle/`.
- `pnpm db:migrate` applies it to Neon.
- `0001_mixed_maria_hill.sql` is additive: it adds `sessions.diagnostic` and
  `mastery.last_hints_used`.
- The schema is frozen for the hackathon; later changes need a migration and an
  update to this document.
- No destructive migration is used during the event. Add a column instead of
  replacing one.

## 6. Deleting data

`DELETE /api/session`:

1. Read the `sid` cookie.
2. `delete from sessions where id = $1`.
3. Foreign keys with `on delete cascade` remove `path_items`, `mastery` and
   `attempts`.
4. Clear the cookie.
5. Return `204`.

The current client also clears every `ariadne.*` key and `sessionStorage` from
the accessibility panel. The API endpoint is `DELETE /api/session`; it deletes
the row and clears the `sid` cookie.

## 7. Degraded persistence

If Neon does not respond:

- The session continues in `localStorage` (profile, path and mastery in memory).
- Attempts are queued and retried on the next successful change.
- The UI shows "local mode" and keeps working.

See `08-degradation-limits.md`.

## 8. API contract

The initial-flow endpoints and their error shape are frozen in
`docs/adr/17-api-contract.md`. The session cookie is `sid`, `httpOnly`, `Secure`
in production, `SameSite=Lax`, `Path=/` and 30 days. The API returns
`{ error: { code, message } }` with stable codes and never a stack trace.

## References

- `docs/adr/08-anonymous-session.md`
- `docs/adr/11-mastered-rule.md`
- `docs/arquitectura/06-curated-content.md`

## 9. Unit storage (T11)

Migration `0002_chemical_spiral.sql` adds `sessions.units jsonb` (nullable).
It maps a concept ID to the exercises served for it
(`{ exerciseA, exerciseB, source, createdAt }`), so the answer key and rubric
stay on the server. `commitAttempt` writes `attempts`, `mastery` and the
`path_items` changes in one Neon HTTP batch (a single transaction).
