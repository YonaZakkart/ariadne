# Task 01 — Repository scaffold and tooling

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R00
**Suggested owner**: Yona
**Branch**: `hito-0/scaffold`
**Depends on**: —

## Objective

A Next.js 16 repository with strict TypeScript that compiles, passes lint, types
and tests, with the agreed folder structure and stack dependencies installed.

## Scope

- [x] Public GitHub repository with `.gitignore` covering `.env*`,
  `node_modules`, `.next` and internal notes.
- [x] Next.js 16.5.1 (App Router, Turbopack) via `create-next-app`.
- [x] Strict TypeScript: `strict`, `noUncheckedIndexedAccess`, `@/*` alias,
  `target: ES2022`.
- [x] Tailwind CSS 4.3.3 with `@tailwindcss/turbopack` and shadcn/ui initialized.
- [x] Biome 2.4.2 for lint, format and imports; no ESLint or Prettier.
- [x] Vitest 5 + Testing Library + jsdom + `tests/setup.ts`.
- [x] lefthook 2.3.2: `pre-commit` lint, `pre-push` typecheck + test.
- [x] Stack dependencies: `zod`, `ai`, `@ai-sdk/groq`, `@ai-sdk/google`,
  `drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit`, `next-intl`,
  `zustand`, `@xyflow/react`, `dagre`, `react-hook-form`, `sonner`,
  `lucide-react`, `motion`, `clsx`, `tailwind-merge`, `class-variance-authority`.
- [x] Folder structure matching `docs/arquitectura/01-project-structure.md`.
- [x] Scripts in `package.json`.
- [x] Complete `.env.example`, not ignored by git.

## Out of scope

- Database schema (T02).
- Visual components (T05, T09).
- Curated content (T06).

## Acceptance criteria

- [x] `pnpm dev` starts the app (HTTP 200 on `localhost:3000`).
- [x] `pnpm build`, `pnpm lint`, `pnpm typecheck` and `pnpm test` pass.
- [x] The structure matches the architecture document.

## Verification

```bash
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```
