# Task 20 — Contextual Yoro and semantic code correction

**Status**: Completed — implementation verified; human PR review required before merge
**Milestone**: R04
**Branch**: `hito-4/yoro-backend`
**Scope approved**: 2026-12-17, superseding the previous no-side-chat rule for this contextual assistant (ADR 21).

- [x] Typed chat/review contracts, anonymous session, current quotas and personal keys.
- [x] Trusted lesson/page/task context; no accidental mapping to legacy advanced concept IDs.
- [x] Python at any level, other-language comparisons, curated product/team/greeting replies and fixed off-topic refusal.
- [x] Reject explicit abuse before model calls; bounded input, structured model validation and escaped text output.
- [x] AI prioritizes task intent for code correction; output plus conservative AST check and curated feedback on outage.
- [x] Isolate browser Python, deny dangerous syntax/capabilities, bound time/output/values and clean up on cancellation.
- [x] Connect the existing panel without redesigning Lessons or Diagnostic; remove the disconnected-AI notice.
- [x] Real provider and Chromium checks; anonymous synthetic sessions deleted.
- [x] Final lint, types, 340 tests (54 files) and production build.
- [x] Feature branch prepared for human review; no merge until reviewed.

## Evidence

Production handlers passed nine synthetic topic cases and four semantic code cases using real Groq/Gemini: basic and advanced Python, implicit and explicit comparisons, greetings/product, off-topic and abuse. The earlier run exposed an inconsistent harmful-request topic; the deterministic guard resolved it and the full case set passed again. Incomplete educational replies exposed by live checks now get conservative completeness validation, and token-budget truncation triggers provider fallback.

Chromium verified actual Python in an opaque-origin iframe, import rejection, AI feedback, chat, 375px layout and no page errors. A separate JavaScript isolation test confirmed origin `null`, app-origin network denied and IndexedDB denied. Python policy checks cover 22 blocked payloads and ten task-structure cases, including later assignments that must not retroactively satisfy an earlier print and alias expansion without exponential trees.

The editor intentionally supports basic expressions for ready lessons 1.1/1.2, not arbitrary Python. Topic classification is probabilistic; it is separate from hard execution capabilities. Local progress is not a secure certification authority. See [API and safety contract](../arquitectura/11-yoro-api.md).
