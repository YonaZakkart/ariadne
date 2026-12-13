# Task 02 — Neon project, Drizzle schema and migration

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R00
**Suggested owner**: Yona
**Branch**: `hito-0/neon-schema`
**Depends on**: T01

## Objective

A Neon database with the four tables applied and a test query that works from the
Next.js runtime.

## Scope

- [x] Neon project in `us-east-1`, `DATABASE_URL` in `.env.local`.
- [x] `drizzle.config.ts` loading `.env.local` with native Node 22
  `process.loadEnvFile`, no `dotenv`.
- [x] `src/db/schema.ts` with `sessions`, `path_items`, `mastery` and `attempts`.
- [x] Indexes: `(session_id, position)` on `path_items`,
  `(session_id, created_at desc)` on `attempts`.
- [x] Foreign keys with `on delete cascade`.
- [x] `pnpm db:generate` and `pnpm db:migrate` applied.
- [x] `src/db/client.ts` with `@neondatabase/serverless`, lazy client.
- [x] `/api/health` checking the connection with `select 1`.

## Out of scope

- Repositories and business queries (T08).
- Content seed (content is static and does not go in the database).

## Acceptance criteria

- [x] The four tables exist in Neon.
- [x] `/api/health` returns `db: "ok"` locally.
- [x] Deleting a `sessions` row cascades to `path_items`, `mastery` and
  `attempts`.
- [x] No credential is in the repository.

## Verification

```bash
pnpm db:generate
pnpm db:migrate
curl http://localhost:3000/api/health
```
