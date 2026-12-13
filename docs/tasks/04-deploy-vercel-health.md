# Task 04 — Empty Vercel deploy with `/api/health`

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R00
**Suggested owner**: Yona / Evelin
**Branch**: `hito-0/deploy`
**Depends on**: T01, T02, T03

## Objective

A public URL that responds and reports the database, both AI providers and the
deployed version. It is the "done" criterion for every following milestone.

## Scope

- [x] Vercel project connected to the repository.
- [x] Environment variables configured in Vercel.
- [x] `GET /api/health` with real checks for `db`, `groq` and `gemini`.
- [x] `version` read from `package.json` through `src/lib/version.ts`.
- [x] Latency per service and total.
- [x] `?probe=0` to skip model calls.
- [x] Green production deploy verified from outside.

## Out of scope

- Custom domain (optional).
- Any product screen.

## Acceptance criteria

- [x] The production URL responds.
- [x] `/api/health` reports `db`, `groq` and `gemini` as `ok` when configured.
- [x] The database is `503` only when the database itself is down.
- [x] No key is exposed in the response.

## Verification

```bash
curl https://ariadne-studio.vercel.app/api/health
curl "https://ariadne-studio.vercel.app/api/health?probe=0"
```
