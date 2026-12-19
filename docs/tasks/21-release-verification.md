# Task 21 — Final UI, navigation and release verification

**Status**: Completed; v1.0.0 authorized after delivery confirmation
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

The user confirmed that the video exists and explicitly requested treating the
Devpost delivery items as complete, with submission following the release.
Those items are accepted on the user's confirmation, not an independent review
of a video URL or submission receipt. T19 is closed for the authorized delivery.

Repository license and asset attribution confirmation are tracked separately in
[#56](https://github.com/YonaZakkart/ariadne/issues/56). No new license grant is
claimed by this release. The user-approved current curriculum is releasable;
the richer graph in T14 remains deferred scope. Prepare v1.0.0 from the tested
main commit after successful deployment verification.

Rollback: revert the release squash commit through a new PR and redeploy the
previous main revision. This UI release adds no database migration. Local study
records remain backward-readable by the previous branch version. Existing
Vercel deployment history also retains the previous deployment for restoration.

References: [current event requirements](https://ryzehacks.devpost.com/),
[event calendar](https://ryzehacks.devpost.com/details/dates),
[Critic report](../../src/shared/content/eval/REPORT.md).
