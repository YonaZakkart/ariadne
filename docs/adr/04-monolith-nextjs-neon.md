# ADR 04 — Next.js monolith plus Neon on Vercel

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The team has eight days, two main developers and a free-tier
budget. A split frontend/backend would add deployment, CORS, auth and contract
work without improving the demo.

## Decision

Build a **single Next.js 16 application** with App Router, route handlers,
server-side rendering and streaming. Persist session state in **Neon Postgres**
through Drizzle. Deploy to **Vercel Hobby**.

## Rationale

- One deployment, one language, one repository.
- Route handlers cover the API contract without a separate service.
- Neon's HTTP driver works in serverless functions and scales to zero.
- Vercel's preview deployments make each pull request testable.
- The free tiers are enough for the demo.

## Alternatives Considered

- **Next.js frontend plus FastAPI backend**: better separation, but doubles the
  deployment surface and the team would spend time on plumbing.
- **Supabase**: viable, but Neon plus Drizzle gives a typed schema and
  migrations that the team already knows.
- **SQLite or local storage only**: no server-side session, weaker story.

## Consequences

- `domain/` stays pure so it can be tested without the framework.
- Route handlers own validation, session checks and limits.
- Neon may take about 1.5 s on the first request after suspension; this is
  accepted and documented.
- A visible 500 is a release blocker.

## References

- `docs/arquitectura/09-deployment.md`
- `docs/arquitectura/02-data-model.md`
