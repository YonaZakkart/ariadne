# Curated content

**Last updated**: 2026-12-13
**Location**: `src/content/`
**ADRs**: `07-curated-python-content.md`, `12-misconception-taxonomy.md`,
`16-demo-curriculum-advanced-track.md`

## 1. Why it is static

Pedagogical content is the most valuable asset in the repository and the biggest
quality risk. It lives in versioned JSON because:

- It is reviewed in a diff, not in a database.
- It works as an AI cache even when the database or the provider is down.
- It needs no migrations or seed.
- It is the base material the LLM **adapts**, never replaces.

## 2. The delivered graph

The delivered set has **18 concepts** and **nine lessons**. It is an advanced
Python track aligned with the Stitch designs:

| Module | Lessons |
| --- | --- |
| 01 Basic | `01.1` Primitive types and object model; `01.2` Mutability and references; `01.3` Native structures, tuples and hashable contracts |
| 02 Intermediate | `02.1` Comprehensions and lazy evaluation; `02.2` LEGB scopes and closures; `02.3` Decorators and the context protocol |
| 03 Advanced | `03.1` Descriptors, `__slots__` and metaclasses; `03.2` Concurrency with asyncio and the GIL; `03.3` Static typing with Protocol and TypeVar |

Each concept has:

```json
{
  "id": 1,
  "slug": "objetos-identidad-tipo",
  "title": { "es": "Objetos, identidad y tipo", "en": "Objects, identity and type" },
  "baseExplanation": { "es": "…", "en": "…" },
  "references": [{ "title": { "es": "…", "en": "…" }, "url": "https://docs.python.org/3/…" }],
  "prerequisites": [],
  "goalTags": ["fundamentos", "modelo-de-objetos"],
  "lessonSlug": "tipos-primitivos"
}
```

`baseExplanation` is the material the Teacher adapts. `references` points only to
official Python documentation, verified by hand.

### Deviation from the original beginner graph

The original T06 specification described a beginner graph (`print`, variables,
types, arithmetic, conditionals, loops, lists, functions, dictionaries). The
delivered graph is advanced. The decision is recorded as **proposed** in ADR 16;
the beginner graph remains the post-MVP target.

## 3. Validation

`content.test.ts` checks that:

1. The graph has 18 concepts with contiguous IDs and unique slugs.
2. The graph is a DAG (no cycles).
3. Every prerequisite exists.
4. Every concept has at least one `goalTag`.
5. Every concept has `baseExplanation` in both languages.
6. Every concept maps to a real lesson.
7. Every reference uses `https://docs.python.org/3/`.

## 4. Diagnostic bank

`diagnostic.json` has **12 items**, four per difficulty (`easy`, `medium`,
`hard`). Each item declares:

- `conceptId`, `difficulty`, `module`, `title`, `context`.
- A code sample with a filename and language.
- Options with a single unambiguous correct option.
- `misconceptionOnFail` from the closed taxonomy.
- A bilingual explanation.
- The lesson it recommends on failure.

The UI serves the first ten items; the remaining two are kept for the adaptive
selection in T07/T08. The current selection is fixed, not adaptive.

## 5. Misconception taxonomy

`misconceptions.json` has **12 labels**, each with:

- A bilingual label and description.
- The concept it belongs to.
- The prerequisite concepts it implies.

The current labels (`m01`–`m12`) cover advanced topics such as mutable default
arguments, aliasing, tuple hashability, late binding, tuple immutability,
`bool`/`int`, in-place `+=`, `*args`, `return` in `finally`, lazy generators,
`__slots__` and the GIL.

## 6. Lesson cache

`lessons-cache.json` is empty but typed and versioned:

```json
{ "version": 1, "generatedAt": null, "entries": [] }
```

It is the last content fallback. The demo lessons live in `src/content/lessons.ts`
and are served directly.

## 7. How content is curated

1. Write the `baseExplanation` from official Python documentation.
2. Review it in pairs: someone who did not write it looks for conceptual errors.
3. Generate the exercise with the Teacher and correct it by hand.
4. Add it to the bank only if the reference answer and the rubric are
   unambiguous.

**Rule:** if an exercise admits two correct answers, it is discarded. An
ambiguous bank ruins mastery measurement.

## References

- `docs/adr/07-curated-python-content.md`
- `docs/adr/12-misconception-taxonomy.md`
- `docs/adr/16-demo-curriculum-advanced-track.md`
