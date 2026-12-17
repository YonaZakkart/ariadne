# AGENTS.md — Contributor guide

**Project**: Ariadne
**Version**: 1.0.0 (MVP)
**Language of this guide**: English. Spanish translations of the most important
documents live in `docs/ES/`.

This file is the entry point for anyone contributing to Ariadne, human or agent.
Read it before changing code.

## 1. What Ariadne is

Ariadne is a Python learning app that measures understanding with evidence and
traces each mistake back to the missing prerequisite.

A student states a goal, takes a short adaptive diagnostic, receives a path
derived from a prerequisite graph, works through lessons with two exercise
formats, and sees the map change according to what they demonstrated.

- **Current demo track**: nine lessons across three modules (basic, intermediate
  and advanced Python). See `adr/16-demo-curriculum-advanced-track.md`.
- **Long-term target**: the 18-concept beginner graph in
  `arquitectura/06-curated-content.md`.
- **Contextual Yoro assistant** on lessons (ADR 21), limited to Python and verified product information.
- **No accounts or personal data**: the session is anonymous.

## 2. Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript strict |
| UI | Tailwind CSS 4, shadcn-style primitives, Lucide icons |
| State | React state plus `localStorage` for progress and preferences |
| Validation | Zod |
| Database | Drizzle ORM over Neon Postgres |
| AI | Vercel AI SDK with Groq primary and Google fallback |
| Tests | Vitest, Testing Library, jsdom |
| Lint and format | Biome |
| Deploy | Vercel Hobby |

## 3. Non-negotiable rules

1. Work in small, verifiable steps. Do not move on until the code compiles,
   tests pass and the change is documented.
2. Confirm the objective, affected files and success criterion before coding.
3. Code, commits, pull requests and the public README are in **English**.
   Spanish belongs in `docs/ES/` and in user-facing Spanish copy.
4. `main` is always deployable. Use branches named `hito-N/<slug>` or
   `docs/<slug>`, open a pull request and squash-merge it after review.
5. `domain/` does not import `ai/`, `db/` or `content/`. It receives data as
   parameters and stays pure.
6. Components do not calculate domain rules, derive paths or write to the
   database.
7. Validate every LLM output with Zod before it reaches the UI. An invalid
   object does not pass.
8. Visible text goes through the copy layer (`src/lib/ui-copy.ts`) or the
   content JSON. Reference concepts and misconceptions by ID, never by
   translated text.
9. The demo must not break. Every generated piece of content has a fallback.
   A visible 500 is the highest severity.
10. No API key in the client. No `NEXT_PUBLIC_` variable with a secret.
11. Yoro follows ADR 21: contextual Python help, curated product facts and a fixed off-topic refusal. No general-purpose chat.
12. Do not add features outside the MVP without an ADR and approval.
13. Commit atomically: one logical, verified block per commit.
14. Do not add `Co-authored-by` trailers; configure authorship locally.
15. The initial-flow API contract is frozen in `docs/adr/17-api-contract.md`.
    Changing it requires notifying the frontend and updating
    `src/lib/mocks/` the same day.

## 4. Workflow

1. Read this guide, the relevant ADR, the architecture document and the task.
2. Check the repository state: `git status`, current branch, `main` up to date,
   tests green.
3. Propose a plan: objective, files, success criterion and risks.
4. Implement in small blocks: one logical change, one verification, one commit.
5. Verify: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.
6. Document: update the task, add an ADR for a decision, add a gotcha for a trap.
7. Close: English commits, branch updated with `main`, pull request opened and
   reviewed.

If a step fails, reduce the scope before insisting. An unresolved bug becomes a
gotcha.

## 5. Where documentation goes

| Need | Location |
| --- | --- |
| Working rules, commits, branches, Definition of Done | This file and `docs/README.md` |
| Technical decision with alternatives | `docs/adr/` |
| How the system works today | `docs/arquitectura/` |
| Concrete work and acceptance criteria | `docs/tasks/` |
| Bug, trap or unexpected behaviour | `docs/gotchas/` |
| Spanish translation of key documents | `docs/ES/` |

## 6. ADR rules

- File name: `NN-(area)-(case).md` with two digits. `NN` is global and never
  reused.
- Areas: `product`, `architecture`, `data`, `state`, `ui`, `domain`, `ai`,
  `i18n`, `tooling`, `presentation`.
- States: `Proposed`, `Accepted`, `Rejected`, `Superseded by NN`.
- An accepted ADR is not edited to change its decision. Create a new ADR and
  mark the old one as superseded.
- A `Proposed` ADR that blocks a task is resolved before the task starts.

Template:

```md
# Title

**Date**: YYYY-MM-DD
**Status**: Proposed | Accepted | Rejected
**Context**: ...

## Decision

## Rationale

## Alternatives Considered

## Consequences

## References
```

## 7. Task and gotcha rules

- One file per task: `TNN-name.md`, with a checklist and acceptance criteria.
- States: `Pending`, `In progress`, `Blocked`, `Completed`.
- One file per finding in `docs/gotchas/`: symptoms, reproduction, root cause,
  fix, verification and references.
- Open gotchas use `NNN-type-title.md`; resolved ones use `99NN-...`.

## 8. Domain invariants

These never change without an ADR.

1. **Mastery is earned with evidence, not activity.** `mastered` requires at
   least two correct answers, in at least two distinct formats, without hints,
   with high confidence on the last attempt and with no unresolved
   misconception.
2. **A correct answer with low confidence does not close the rule.** It requires
   one more attempt with high confidence.
3. **The Critic can only emit labels from the closed taxonomy.** A label outside
   the list is discarded; a new label is never invented.
4. **The Mentor is deterministic.** The sentence the student sees comes from an
   i18n template, not from an LLM.
5. **The path is derived from the graph.** There is no free editor; the student
   accepts, skips or reorders.
6. **The thread is traced from the misconception label**, not from a free-text
   heuristic.
7. **The LLM adapts curated content; it does not invent it.** Base material
   comes from `src/content/`.
8. **Deterministic grading does not call the LLM.** Multiple choice and
   predict-output items are graded in code.
9. **No personal data is stored or sent to the model.** No name, email or IP in
   prompts.
10. **Every amount, concept and label is referenced by ID**, never by translated
    text.

## 9. Accessibility checklist

- [ ] Every control has an accessible name.
- [ ] Focus is visible on every interactive element.
- [ ] Contrast is AA or better in dark, light and reading themes.
- [ ] The full flow is keyboard operable.
- [ ] Reading mode does not break the layout at 360 px or on desktop.
- [ ] `prefers-reduced-motion` is respected.
- [ ] Mastery state never depends on color alone.
- [ ] Language changes without a reload and without losing state.
- [ ] New text exists in Spanish and English.

## 10. Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm db:generate
pnpm db:migrate
pnpm db:studio
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm test
pnpm test:watch
pnpm smoke:ai
pnpm eval:critic
```

Do not add scripts or tools outside the approved stack without an ADR.

## 11. Definition of Done

- [ ] `pnpm build`, `pnpm typecheck`, `pnpm lint` and `pnpm test` pass.
- [ ] The task acceptance criteria are met.
- [ ] Tested at 360 px and on desktop.
- [ ] New text exists in Spanish and English.
- [ ] Keyboard navigable, visible focus, AA contrast.
- [ ] Tested with the LLM key disabled: cache or local mode serves the UI.
- [ ] No database writes outside `db/repos/`.
- [ ] No new `any`.
- [ ] Documentation updated (task, ADR or gotcha).
- [ ] Branch registered and pull request opened against `main`.
- [ ] Commits in English, without `Co-authored-by`.
