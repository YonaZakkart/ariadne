# Task 21 — Final UI, navigation and release verification

**Status**: Completed; v1.0 release held for delivery confirmation
**Date**: 2026-12-18
**Pull request**: #55

## Changes

- Preserve Ariadne's dark artwork palette when the interface switches to light mode.
- Announce newly earned achievements at the top center, queue simultaneous awards,
  show each for 4.5 seconds and animate its exit. Historical awards and reloads do
  not replay notifications. Reduced-motion preferences disable the animation.
- Fully prefetch links in the main learning workflow. These pages use client-owned
  progress; authenticated API responses and session boundaries remain unchanged.

## Verification

- `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` passed.
- 404 tests across 65 files; production dependency audit reported zero vulnerabilities.
- Chromium verified identical computed mascot fills/strokes in both themes,
  notification placement, queueing, duration, exit, reduced motion and no reload replay.
- Ten separate browser profiles passed: five introductory lessons and five initial
  diagnostics (units 1–4), alternating 360px/desktop and light/dark themes.
- Correct answers with different confidence produced the expected 80%/100% scores.
  Next-lesson navigation and persisted diagnostic baselines were checked.
- One flow forced health failure and still completed local learning. AI review was
  explicitly unavailable in these ten flows, exercising deterministic fallback.
  Live Critic accuracy is documented separately in the frozen 20-case report.
- No browser page errors were observed in these checks. This is not a claim of
  exhaustive accessibility, cross-browser or physical-device certification.

## Navigation measurement

The root locale cookie makes these routes dynamic. Default link prefetching did
not retain complete page payloads. Before the change, each warm navigation among
home, map and profile requested an RSC payload; afterward, all eight warm
transitions in the same production-local test used zero RSC requests.

Observed end-to-end times stayed approximately 100–117 ms in the warm local
sample. No measured latency reduction is claimed. Full prefetching adds initial
traffic, so first visits can cost more; the purpose is to avoid repeat network
round trips during subsequent navigation. This sample is not a controlled
performance benchmark. The Vercel preview required authentication and was not
bypassed; preview protection and remote network latency were not measured.

## Issue triage and release decision

T13 and T15 are complete for the user-approved current lesson/dashboard flow;
old server-Mentor/streaming requirements are described explicitly in those task
files rather than silently claimed. T17 and T18 have recorded implementation,
backend and current browser evidence.

T14 remains open: an interactive prerequisite graph and mistake thread are not
implemented in the current primary list-based map. The submission must describe
the delivered map honestly. This is deferred product scope rather than a hidden
claim in the prepared story.

T19 remains open. A public video, completed submission and submission ID/team
fields have not been verified. No repository LICENSE exists in the reviewed tree;
license and attribution choices need confirmation before publishing a stable
release. Public event requirements currently allow a video up to three minutes,
whereas the original task specifies two. Confirm current deadlines and category
eligibility in the actual submission form.

Do not create v1.0 or bump the package version until those delivery gates are
resolved. Passing software checks alone do not establish a completed submission.

References: [current event requirements](https://ryzehacks.devpost.com/),
[event calendar](https://ryzehacks.devpost.com/details/dates),
[Critic report](../../src/shared/content/eval/REPORT.md).
