# 999 — Groq strict mode rejects schemas with optional properties

**Type**: trap
**State**: Resolved
**Date**: 2026-12-14
**Version**: 1.0.0
**Area**: AI
**Detected in**: `/api/unit/[conceptId]/exercises`, `pnpm smoke:ai --unit`

## Symptoms

Every unit generation failed twice on Groq and came from Gemini after ~7 s:

```text
invalid JSON schema for response_format: /properties/exerciseA/required:
`required` is required to be supplied and to be an array including every key
in properties
```

## Root cause

`exerciseSchema` has optional `options` and `correct`. Groq's strict structured
output requires every property to be listed in `required`.

## Fix

`unitWireSchema` sends optional fields as required and nullable; `unitFromWire`
turns `null` back into absent fields (and drops `options` outside `mcq`). Its
refinement runs `unitSchema`, so cross-field errors still trigger the corrected
retry.

## Verification

`schemas.test.ts` walks the JSON Schema and asserts every property is required.
`pnpm smoke:ai --unit 4` now answers from Groq on the first attempt; exercises
take 2.4–4.5 s.
