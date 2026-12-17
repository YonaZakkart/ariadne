# Gotchas — known errors and traps

**Purpose**: record findings that slow down or break development: bugs,
unexpected behaviour, library limitations and approaches that looked right but
were not. They prevent the same mistake twice and leave evidence of the fix.

## Main rule

**One file = one finding.** Do not group different problems in the same file.

## Naming

```text
(NN)-type-title.md
```

| Prefix | State | Use |
| --- | --- | --- |
| `00` | Pending triage | New finding without a final number. Number it or discard it. |
| `001`–`999` | Open | Sequential number by discovery order. Never reused. |
| `99NN...` | Resolved | Replace the `00` prefix with `99`. |

When `001` is resolved, rename the file to `991`; `001` is never reused. The `00`
prefix is only an inbox.

## Types

| Type | When |
| --- | --- |
| `error` | Reproducible failure: exception, broken build, wrong data. |
| `gotcha` | Unexpected or non-obvious behaviour of a tool. |
| `trap` | An approach that looks reasonable but causes problems; include the right way. |

## Lifecycle

1. **Detect**: create the file with the next number (or `00` if triage is
   missing).
2. **Document**: symptoms, reproduction, impact and workaround.
3. **Investigate**: root cause, not only the symptom.
4. **Resolve**: apply the fix and verify it.
5. **Close**: rename to `99NN`, complete cause/fix/verification and update the
   index.
6. **Link**: from the affected task, milestone or ADR.

## Index

| Number | Type | Title | State |
| --- | --- | --- | --- |
| 991 | trap | `create-next-app` 16 enables Cache Components by default | Resolved |
| 992 | trap | Reasoning models return empty text with a low output budget | Resolved |
| 993 | gotcha | Tailwind preflight removes the native dialog margin | Resolved |
| 994 | trap | Reading mode makes display headings too large | Resolved |
| 995 | error | The map locked the lessons the diagnostic recommended | Resolved |
| 996 | trap | API store failures were swallowed without a server log | Resolved |
| 007 | gotcha | Lesson content is only available in Spanish | Open |
| 998 | trap | `streamText` errors do not throw, so the stream never fell back | Resolved |
| 999 | trap | Groq strict mode rejects schemas with optional properties | Resolved |
| 9910 | error | The Critic only saw misconception IDs | Resolved |
| 011 | error | Cached copy exercise allows unrelated *args label m08 | Open |

- [9912 — Opaque-origin Python workers](9912-opaque-origin-python-workers.md): use a classic blob worker with a dynamic runtime import, preserving sandbox isolation.
