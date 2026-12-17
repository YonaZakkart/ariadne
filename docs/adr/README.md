# Architecture Decision Records

An ADR records a decision that has real alternatives and that someone could
question later. Routine implementation changes and bugs do not need an ADR; bugs
go to `docs/gotchas/`.

## Naming

```text
NN-(area)-(case).md
```

- `NN`: two digits, global and never reused.
- `area`: `product`, `architecture`, `data`, `state`, `ui`, `domain`, `ai`,
  `i18n`, `tooling` or `presentation`.
- `case`: a short kebab-case description.

## States

| State | Meaning |
| --- | --- |
| `Proposed` | Under discussion; do not implement until approved. |
| `Accepted` | Current decision. |
| `Rejected` | Evaluated and discarded; the record is kept. |
| `Superseded by NN` | No longer applies; points to the current ADR. |

An accepted ADR is never edited to change its decision. Create a new ADR and mark
the old one as superseded.

## Template

```md
# Title

**Date**: YYYY-MM-DD
**Status**: Proposed | Accepted | Rejected
**Context**: situation, constraints and problem.

## Decision

## Rationale

## Alternatives Considered

## Consequences

## References
```

## Index

| N.º | File | Decision | State |
| --- | --- | --- | --- |
| 01 | `01-evidence-based-mastery.md` | The product is defined by evidence-based mastery | Accepted |
| 02 | `02-product-name-ariadne.md` | Product name: Ariadne | Accepted |
| 03 | `03-tracks-ai-accessible.md` | Compete in AI in Education and Accessible Education | Accepted |
| 04 | `04-monolith-nextjs-neon.md` | Next.js monolith plus Neon on Vercel | Accepted |
| 05 | `05-ai-provider-groq-gemini.md` | Groq primary, Gemini fallback, cache last | Accepted |
| 06 | `06-ai-four-roles-deterministic-coordinator.md` | Four AI roles with a deterministic coordinator | Accepted |
| 07 | `07-curated-python-content.md` | One curated Python topic, no free topics | Accepted |
| 08 | `08-anonymous-session.md` | Anonymous cookie session, no registration | Accepted |
| 09 | `09-degradation-chain.md` | Mandatory degradation chain; no visible 500 | Accepted |
| 10 | `10-declared-confidence.md` | Confidence declared before the result | Accepted |
| 11 | `11-mastered-rule.md` | Explicit five-condition mastery rule | Accepted |
| 12 | `12-misconception-taxonomy.md` | Closed taxonomy of 12 misconceptions | Accepted |
| 13 | `13-prerequisite-map.md` | Prerequisite map in the MVP | Accepted |
| 14 | `14-primary-model-qwen.md` | Primary model: `qwen/qwen3.8-27b` | Accepted |
| 15 | `15-visual-identity-accessibility.md` | Indigo/gold identity and accessibility foundation | Accepted |
| 16 | `16-demo-curriculum-advanced-track.md` | Keep the advanced nine-lesson demo track | Proposed |
| 17 | `17-api-contract.md` | Freeze the initial-flow API contract | Accepted |
| 18 | `18-unit-attempt-contract.md` | Unit and attempt contract, server-side exercises | Accepted |
| 19 | `19-attempt-criterion-feedback.md` | Return rubric results only after an attempt | Accepted |
| 20 | `20-client-degradation-recovery.md` | Recover local-first flow and isolate personal Groq credentials | Accepted |

| 21 | `21-ai-contextual-yoro.md` | Contextual tutoring, code-intent review and isolated beginner execution | Accepted |
