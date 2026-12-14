# 007 — Lesson content is only available in Spanish

**Type**: gotcha
**State**: Open
**Date**: 2026-12-13
**Version**: 1.0.0
**Area**: i18n
**Detected in**: `src/content/curriculum.ts`, `src/content/lessons.ts`

## Symptoms

With the interface in English, module names, lesson titles, theory and quiz
questions on `/mapa`, `/progreso` and `/lecciones/*` stay in Spanish.

## Impact

Medium for an English-speaking judge: the shell and diagnostic switch language,
the lessons do not.

## Root cause

The nine-lesson demo track (ADR 16) was written as plain Spanish strings, while
the diagnostic bank uses `LocalizedText`.

## Workaround

None in code yet. Moving the curriculum and lessons to `LocalizedText` (as the
diagnostic bank does) is content work for the delivery milestone.
