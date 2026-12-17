# Ariadne

Ariadne is a Python learning web app that measures what you actually understand
and follows the thread from each mistake back to the concept you are missing.

The app combines an adaptive diagnostic, a prerequisite map and short lessons.
When an answer is wrong, Ariadne tags the misconception and points to the
foundation that needs review instead of only saying "try again".

- **Live demo**: <https://ariadne-studio.vercel.app/>
- **Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Drizzle, Neon,
  Vercel AI SDK (Groq and Google).
- **Languages**: Spanish and English interface. The diagnostic bank is bilingual.
- **Accessibility**: dark, light and reading themes, plain-language copy,
  read-aloud controls, keyboard navigation and AA contrast.

## What is in this repository

| Route | Purpose |
| --- | --- |
| `/` | Landing page with the product story and the diagnostic entry point |
| `/diagnostico` | Adaptive diagnostic with confidence calibration |
| `/diagnostico/informe` | Diagnostic report, deterministic Mentor message and recommendations |
| `/mapa` | Learning map with module and lesson states |
| `/lecciones/[slug]` | Lesson theory with reading mode and read-aloud |
| `/lecciones/[slug]/quiz` | Check quiz with immediate feedback |
| `/progreso` | Progress overview and reset action |
| `/api/session` | Create or delete the anonymous session and its `sid` cookie |
| `/api/goal` | Classify the goal and return a localized summary |
| `/api/diagnostic` | Adaptive diagnostic, one item at a time |
| `/api/path` | Derive, accept, skip or reorder the learning path |
| `/api/health` | Database and provider health probe |

The initial-flow API contract is frozen in
[`adr/17-api-contract.md`](adr/17-api-contract.md). Set
`NEXT_PUBLIC_USE_MOCKS=1` to build the frontend against
`src/lib/mocks/` without a database.

## Quick start

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>. The current UI renders without database or model
credentials. Copy `.env.example` to `.env.local` when you need the backend
checks or the AI smoke test.

## Quality commands

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The suite covers the curated content, the diagnostic domain, progress storage,
design-token contrast in every theme, preferences and the provider fallback.

## Design system

The palette and typography live in `src/app/globals.css`:

- Deep indigo surfaces with a single gold accent ("golden thread on indigo").
- Inter for UI, Cormorant Garamond for display headings, Atkinson Hyperlegible
  for reading mode and JetBrains Mono for code.
- Semantic tokens for surfaces, text, borders, code and the five map states.
- `[data-theme="light"]` and `.reading-mode` remap the same tokens; no component
  contains literal colors.
- `src/app/tokens.test.ts` checks AA contrast in dark, light and reading themes.

## Accessibility preferences

The accessibility panel is available from every screen. It stores preferences in
`localStorage` and applies them on the first paint through an inline script:

| Preference | Storage key | Effect |
| --- | --- | --- |
| Theme | `ariadne.theme` | `dark`, `light` or `system` |
| Reading mode | `ariadne.reading-mode` | Cream paper, Atkinson Hyperlegible, shorter lines |
| Plain language | `ariadne.plain-language` | Shorter, simpler interface copy |
| Read aloud | `ariadne.voice` | Shows play, pause and stop controls on lessons |
| Language | `ariadne.locale` | Spanish or English, also stored in a cookie |

## Content

The curated content lives in `src/content/`:

- `concepts.json`: 18 concepts with prerequisites, bilingual explanations and
  official Python documentation references.
- `diagnostic.json`: 12 diagnostic items, four per difficulty.
- `misconceptions.json`: 12 misconception labels with prerequisite concepts.
- `lessons-cache.json`: typed cache placeholder for generated lessons.
- `curriculum.ts`: the nine demo lessons grouped into three modules.
- `lessons.ts`: theory and quizzes for the nine lessons.

## Yoro

The lesson assistant uses the configured AI providers for contextual Python help and code-intent review, with curated fallback. See [the API and execution boundary](arquitectura/11-yoro-api.md) and [ADR 21](adr/21-ai-contextual-yoro.md).

## Documentation

- [`AGENTS.md`](AGENTS.md): contributor and agent guide.
- [`adr/`](adr/): architecture and product decisions.
- [`arquitectura/`](arquitectura/): how the system works today.
- [`gotchas/`](gotchas/): known traps and their fixes.
- [`tasks/`](tasks/): implementation tasks and acceptance criteria.
- [`ES/README_ES.md`](ES/README_ES.md): Spanish overview.
- [`ES/tasks/`](ES/tasks/): Spanish task files.

## Environment variables

See `.env.example`. Never commit real keys. The health endpoint treats a
missing model key as `unconfigured`; the UI does not require any key to render.
