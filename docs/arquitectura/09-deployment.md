# Deployment

**Last updated**: 2026-12-13
**ADR**: `04-monolith-nextjs-neon.md`

## 1. Topology

```text
GitHub (main)
    │  push → automatic deploy
    ▼
Vercel Hobby — Next.js 16 (SSR + route handlers + streaming)
    │                 maxDuration: 300 s
    │
    ├──► Neon Postgres (us-east-1) via HTTP driver
    │
    ├──► Groq API        (primary)
    └──► Google AI Studio (fallback)
```

One deployment. No cron, no keep-alive, no worker.

## 2. Services and limits

| Component | Service | Plan | Relevant limit | Risk |
| --- | --- | --- | --- | --- |
| App | Vercel | Hobby | 300 s/function, 100 GB-h/month, non-commercial | Low |
| Database | Neon | Free | 100 CU-h/month, 1 GB, scale to zero after 5 min | Low |
| Primary LLM | Groq | Free | 30 RPM, 1,000 RPD, 200K tokens/day | Medium |
| Fallback LLM | Google AI Studio | Free | 15 RPM, 500 RPD | Medium |
| Repository | GitHub | Free | Public | — |

## 3. Environment variables

Set them in *Vercel → Project Settings → Environment Variables* and in
`.env.local` for development.

```bash
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
GROQ_API_KEY=gsk_...
GOOGLE_GENERATIVE_AI_API_KEY=...
NEXT_PUBLIC_APP_URL=https://ariadne.vercel.app
AI_SESSION_CALL_LIMIT=40
AI_DAILY_CALL_LIMIT=400
```

Rules:

- No key with a `NEXT_PUBLIC_` prefix.
- `.env.example` has names and no values. `.env*` is git-ignored.
- If a key leaks into a commit, rotate it before continuing.

## 4. Deploy flow

| Moment | Action |
| --- | --- |
| Hito 0 | Vercel project connected to GitHub; empty deploy with `/api/health` |
| Every PR merged to `main` | Automatic production deploy |
| Every open PR | Preview deployment with its own URL |
| Hito 4 | Final deploy verified from a clean browser and a phone |

`/api/health` returns:

```json
{
  "db": "ok",
  "groq": "ok",
  "gemini": "ok",
  "version": "0.1.0",
  "models": { "groq": "qwen/qwen3.8-27b", "gemini": "gemini-flash-lite-latest" },
  "latencyMs": { "db": 568, "groq": 1903, "gemini": 922, "total": 1906 }
}
```

Rules:

- **200 if the database responds, 503 if not.** A model outage does not make the
  app unavailable: the provider chain and the cache keep it serving.
- Service states: `ok`, `error`, `unconfigured`, `skipped`.
- **`?probe=0`** skips model calls and responds in about 140 ms. Use it for
  monitoring; without the flag, each call spends about 20 tokens per provider.
- An empty text response counts as `error` (gotcha 992).

## 5. Database

- Neon project in `us-east-1`, close to Vercel.
- Schema applied with `pnpm db:migrate`.
- Connection through `@neondatabase/serverless` over the Neon pooler. The driver
  speaks HTTP, not TCP: no connection exhaustion in serverless and no pool to
  maintain.
- Neon scales to zero after five minutes of inactivity and wakes on demand.
  Measured on 2026-12-10:

| Call | Latency |
| --- | --- |
| First after inactivity | 1568 ms |
| Second | 437 ms |
| Third (warm) | 128 ms |

The first judge request may take about 1.5 s if the project has been idle. This
is accepted; a cron would add complexity without improving the demo.

## 6. Domain

- Option A: Vercel subdomain (`ariadne.vercel.app`). Zero work.
- Option B: free hackathon `.xyz` domain. Claim it only if the process is quick
  and does not distract from development.
- In both cases, set `NEXT_PUBLIC_APP_URL` to the real URL.

## 7. Operation during evaluation

- Nothing special: Vercel does not sleep and Neon does not pause permanently.
- If the jury evaluates days later, the app still responds; the first query may
  take about 1.5 s if compute was suspended.
- The 400-call daily limit protects the quota; normal use does not reach it.

## 8. Rollback

- Vercel can return to a previous deployment from the dashboard in one click.
- The database is not migrated destructively during the hackathon, so a code
  rollback does not break data.
- If a migration fails in production, apply the inverse SQL by hand and record a
  gotcha.

## 9. Deploy checklist

- [ ] `main` deploys without errors.
- [ ] `/api/health` reports the three services as `ok`.
- [ ] The full flow works on the production URL, not only locally.
- [ ] Streaming works in production.
- [ ] The session cookie uses `Secure` and `SameSite=Lax`.
- [ ] `.env` is not in the repository.
- [ ] The repository is public and the README explains how to run it.

## References

- `docs/adr/04-monolith-nextjs-neon.md`
- `docs/arquitectura/08-degradation-limits.md`
