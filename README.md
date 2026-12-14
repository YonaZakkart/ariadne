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
| `/progreso` | Progress summary by module |
| `/privacidad`, `/cookies`, `/terminos`, `/accesibilidad` | Privacy policy, cookie policy, terms of use and accessibility statement (ES/EN) |

The landing page stores the language in `localStorage` and in the
`ariadne.locale` cookie; the document `lang` is rendered on the server and
updated live. Diagnostic answers are stored in `sessionStorage` and feed the
report; if there are no saved answers, the example report from the designs is
shown.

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

Progress is real and starts at `0 / 9`. Each finished quiz marks its lesson as
completed, unlocks the next one and updates the map, `/progreso` and the report
recommendations. Once a diagnostic is complete, the lessons it recommends open
on the map as suggested review, even ahead of the sequential order. The state is stored in `localStorage` under
`ariadne.progress.v1`, so it survives reloads and tabs in the same browser. The
curriculum has nine lessons in three modules:

- `01.1` Primitive types and the object model
- `01.2` Mutability and memory references
- `01.3` Native structures, tuples and hashable contracts
- `02.1` Comprehensions and lazy evaluation
- `02.2` LEGB scopes and lexical closures
- `02.3` Decorators and the context protocol
- `03.1` Descriptors, `__slots__` and metaclasses
- `03.2` Concurrency with asyncio and the GIL
- `03.3` Static typing with Protocol and TypeVar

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

- `src/content/diagnostic.ts`: diagnostic question bank.
- `src/content/curriculum.ts`: modules, lessons and map states.
- `src/content/lessons.ts`: theory and quizzes for the nine lessons.
- `src/domain/diagnostic.ts`: metric, level and recommendation calculation.
- `src/lib/progress-storage.ts`: progress persistence in `localStorage`.

## Documentation

- [`docs/README.md`](docs/README.md): documentation index.
- [`docs/AGENTS.md`](docs/AGENTS.md): contributor and agent guide.
- [`docs/adr/`](docs/adr/): architecture and product decisions.
- [`docs/arquitectura/`](docs/arquitectura/): how the system works.
- [`docs/gotchas/`](docs/gotchas/): known traps.
- [`docs/tasks/`](docs/tasks/): tasks and acceptance criteria.
- [`docs/ES/README_ES.md`](docs/ES/README_ES.md): Spanish overview.
- [`docs/ES/tasks/`](docs/ES/tasks/): Spanish task files.
