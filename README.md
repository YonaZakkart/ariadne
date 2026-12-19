<p align="center">
  <img src="docs/assets/banner.svg" alt="Ariadne: follow the thread to the concept you're missing" width="100%">
</p>

# Ariadne

A Python learning platform with an adaptive diagnostic, a prerequisite map and
short lessons. Built for **Ryze Hacks 2026** (AI in Education and Accessible
Education tracks). The interface implements the Stitch designs in
[`design/stitch`](design/stitch).

**Live demo**: <https://ariadne-studio.vercel.app/>

## Stack

- Next.js 16 (App Router, Turbopack) + React 19
- Tailwind CSS 4 with the design tokens in `src/app/globals.css`
- `next/font`: Inter (UI), Cormorant Garamond (display), Atkinson Hyperlegible
  (reading) and JetBrains Mono (code)
- TypeScript, Biome and Vitest
- Drizzle ORM + Neon and the Vercel AI SDK (Groq / Google) for the next phases

## Screens

| Route | Reference design |
| --- | --- |
| `/` | Landing page with the name, bilingual tagline and ES/EN selector |
| `/diagnostico` | Diagnostic quiz with confidence calibration |
| `/diagnostico/informe` | Report with metrics, the deterministic Mentor rule and recommended lessons |
| `/mapa` | Learning map with modules, completed lessons, review and locked states |
| `/lecciones/[slug]` | Lesson theory with reading mode and read-aloud |
| `/lecciones/[slug]/quiz` | Check quiz with immediate feedback |
| `/progreso` | Next lesson, goal and learning outcomes |
| `/glosario` | Searchable bilingual reference, always available without a test |
| `/perfil` | Profile, optional titles, manual completions and test statistics |
| `/privacidad`, `/cookies`, `/terminos`, `/accesibilidad` | Privacy policy, cookie policy, terms of use and accessibility statement (ES/EN) |

The landing page stores the language in `localStorage` and in the
`ariadne.locale` cookie; the document language is rendered on the server and
updated live. The active learning flow stores profile, progress and reading
position under `ariadne.learning.v2`. Unfinished lesson tests and diagnostics
use `ariadne.study.v1.*`; reloads preserve question order, answers, confidence
and feedback. Confirming Leave discards the active attempt.

## API

The initial-flow contract is frozen in
[`docs/adr/17-api-contract.md`](docs/adr/17-api-contract.md) and the unit flow
in [`docs/adr/18-unit-attempt-contract.md`](docs/adr/18-unit-attempt-contract.md):

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/session` | Create the anonymous session and the `sid` cookie |
| `DELETE` | `/api/session` | Delete the session and its rows |
| `POST` | `/api/goal` | Classify the goal and return a localized summary |
| `POST` | `/api/diagnostic` | Adaptive diagnostic, one item at a time |
| `POST` | `/api/path` | Derive the path |
| `PATCH` | `/api/path` | Accept, skip or reorder a path item |
| `POST` | `/api/unit/[conceptId]/lesson` | Stream the adapted explanation (`text/plain`) |
| `POST` | `/api/unit/[conceptId]/exercises` | Two exercises of distinct formats, without the answer key |
| `POST` | `/api/attempt` | Grade, update mastery and return the Mentor's next step |
| `GET` | `/api/health` | Database and provider probe |

Set `NEXT_PUBLIC_USE_MOCKS=1` to build against `src/lib/mocks/` without a
database. Errors use `{ error: { code, message } }` with stable codes.

## Visual identity

`src/app/globals.css` concentrates the palette, spacing scale, radii, shadows and
typography. It includes the five map states (`locked`, `available`,
`in-progress`, `review`, `mastered`) with a text-safe colour and a container pair
for each, plus the `.reading-mode` class with its cream background, Atkinson
typography and 68ch measure. `src/app/tokens.test.ts` checks AA contrast in the
dark, light and reading themes and rejects literal colours in components and
routes. The logo is a square labyrinth with the gold thread running its corridor to the
knot at the centre: `src/app/icon.svg` (favicon), `src/app/apple-icon.png`,
`public/icons/` (manifest and maskable PNGs) and `docs/assets/` (logo, lockup
and README banner). `src/app/opengraph-image.png` and `twitter-image.png` are the
share images; the manifest is `src/app/manifest.ts`.

## Accessibility

The accessibility panel is available from every screen:

- **Theme**: dark (default), light or system.
- **Reading mode**: cream paper, Atkinson Hyperlegible and shorter lines.
- **Plain language**: shorter, simpler interface copy.
- **Read aloud**: play, pause and stop with `speechSynthesis` on lessons.
- **Language**: Spanish or English without reloading.

Preferences are stored in `localStorage` and applied before the first paint by an
inline script. The full flow is keyboard operable, uses visible focus, AA
contrast and respects `prefers-reduced-motion`.

## Progress

Starting from zero begins at **0.1** in Introduction and Concepts. Its four
lessons explain programming, execution, `print()` and reading errors, with two
or three questions each and no unit final. The glossary is a reference rather
than a lesson. An initial diagnostic recognizes Unit 0 without assessing it;
its question pool and the existing diagnostic route are unchanged.

The curriculum contains **45 lessons**: four introductory lessons and the
existing 41 lessons across Fundamentals, Essential, Intermediate and Advanced
Python. Reading pages vary by lesson and use connected numbered circles.
Completed tests unlock the next lesson; units 1–4 also require their final
assessment and assigned reviews before advancing. Profile completion counts
include only lessons passed manually, without a fixed denominator.

Yoro answers concise contextual questions in Spanish or English and respects
the plain language preference. Its product knowledge is reviewed in
`src/shared/content/yoro-knowledge.ts`, with separate capabilities and origin
sections. Chat supports safe Markdown and verified links, without raw HTML.
The three basic titles display plain text; ranked titles retain their visual
themes and require achievement milestones. `/logros` lists 22 permanent local
achievements with award dates. The profile links to this view and displays four
statistics. After the home checklist, learners can share a personalized
invitation up to five times. These are share actions, not verified referrals.

Yoro keeps one local conversation for the last accessible lesson. Closing the
panel, reloading or visiting Home preserves it; entering another lesson clears
it. The light theme uses warm paper surfaces and adapts status, title and action
colors for contrast. The animated banner and static social previews share the
same artwork.

## Development

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Quality

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in the database and AI provider
credentials. The current interface does not need those variables to render.

## Content

- `src/shared/content/progression.ts`: the ordered 45-lesson curriculum.
- `src/shared/content/lesson-pages.ts`: bilingual reading pages; introduction
  and supplemental pages are maintained in adjacent JSON files.
- `src/shared/content/learning-bank.ts`: lesson assessments, including the short
  introductory tests. Diagnostic exercises remain a separate pool.
- `src/shared/content/glossary.ts`: bilingual concepts, without assessments.
- `src/shared/domain/learning.ts`: progression, scoring, statistics and titles.
- `src/frontend/shared/stores/learning-store.ts`: persisted learning state.
- `src/frontend/shared/stores/study-storage.ts`: validated active test drafts.
- `src/shared/content/yoro-knowledge.ts`: reviewed product and character facts.

## Documentation

- [`docs/README.md`](docs/README.md): documentation index.
- [`docs/AGENTS.md`](docs/AGENTS.md): contributor and agent guide.
- [`docs/adr/`](docs/adr/): architecture and product decisions.
- [`docs/arquitectura/`](docs/arquitectura/): how the system works.
- [`docs/gotchas/`](docs/gotchas/): known traps.
- [`docs/tasks/`](docs/tasks/): tasks and acceptance criteria.
- [`docs/ES/README_ES.md`](docs/ES/README_ES.md): Spanish overview.
- [`docs/ES/tasks/`](docs/ES/tasks/): Spanish task files.
