# Project structure

**Last updated**: 2026-12-13

## 1. Tree

```text
ariadne/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # fonts, metadata, preferences bootstrap
│   │   ├── page.tsx                   # landing
│   │   ├── diagnostico/page.tsx       # diagnostic quiz
│   │   ├── diagnostico/informe/page.tsx
│   │   ├── mapa/page.tsx              # learning map
│   │   ├── progreso/page.tsx          # progress overview
│   │   ├── lecciones/[slug]/page.tsx  # lesson theory
│   │   ├── lecciones/[slug]/quiz/page.tsx
│   │   ├── api/health/route.ts
│   │   ├── globals.css                # tokens, themes, reading mode
│   │   ├── icon.svg
│   │   └── manifest.ts
│   ├── components/
│   │   ├── a11y/                      # SpeakButton
│   │   ├── diagnostic/                # quiz and report
│   │   ├── layout/                    # shell, sidebar, brand, settings, focus bar
│   │   ├── lessons/                   # theory and quiz
│   │   ├── map/                       # learning map, progress, state icons
│   │   └── ui/                        # button, badge, code block, rich text
│   ├── content/
│   │   ├── concepts.json
│   │   ├── diagnostic.json
│   │   ├── misconceptions.json
│   │   ├── lessons-cache.json
│   │   ├── curriculum.ts
│   │   ├── lessons.ts
│   │   └── *.test.ts
│   ├── domain/
│   │   └── diagnostic.ts              # summary, level and recommendations
│   ├── ai/
│   │   ├── provider.ts                # provider chain and error classification
│   │   └── provider.test.ts
│   ├── db/
│   │   ├── schema.ts                  # four tables
│   │   └── client.ts
│   ├── hooks/
│   │   └── use-speech.ts              # speechSynthesis play/pause/stop
│   └── lib/
│       ├── design-tokens.ts
│       ├── diagnostic-storage.ts
│       ├── locale.ts
│       ├── preferences.ts
│       ├── progress-storage.ts
│       ├── ui-copy.ts
│       └── utils.ts
├── design/stitch/                     # exported visual references
├── drizzle/                           # generated migrations
├── docs/                              # public documentation
├── public/
├── scripts/
├── biome.json
├── drizzle.config.ts
├── next.config.ts
├── package.json
├── tsconfig.json
└── vitest.config.mts
```

## 2. Responsibilities

| Folder | Responsibility | Must not |
| --- | --- | --- |
| `app/` | Routes, composition, route handlers | Contain domain rules |
| `components/` | Presentation and interaction | Write to the DB, call the LLM, calculate domain |
| `content/` | Curated, immutable data | Contain logic |
| `domain/` | Pure rules: diagnostic summary, mastery, path, mentor | Import `ai/`, `db/`, `content/` or `app/` |
| `ai/` | Provider chain, schemas, prompts, budget | Write to the DB |
| `db/` | Schema, client, repositories | Contain business rules |
| `lib/` | Cross-cutting utilities and client storage | Contain domain rules |

## 3. Dependency rules

```text
app → domain, ai, db, content (allowed)
ai  → domain (allowed)
domain → nothing
components → types and pure helpers only
```

`domain/` receives data as parameters. That is what allows it to be tested
without network, database or model.

## 4. Naming

| Element | Convention | Example |
| --- | --- | --- |
| Page | `page.tsx` in a route folder | `app/mapa/page.tsx` |
| Route handler | `route.ts` | `app/api/health/route.ts` |
| Component | PascalCase | `LearningMap` |
| Hook | camelCase with `use` | `useSpeech` |
| Domain module | kebab-case | `progress-storage.ts` |
| Test | next to the file + `.test.ts` | `content.test.ts` |

## 5. Configuration

- `@/*` maps to `src/*`.
- `strict: true`, `noUncheckedIndexedAccess: true`.
- Biome for lint and format; no ESLint or Prettier.
- Tailwind CSS 4 via `@tailwindcss/turbopack`.

## References

- `docs/AGENTS.md`
- `docs/adr/04-monolith-nextjs-neon.md`
