# The thread: prerequisite graph and error tracing

**Last updated**: 2026-12-13
**Target code**: `src/domain/path.ts`, `src/domain/mentor.ts`, `src/components/map/`
**Current code**: `src/content/curriculum.ts`, `src/components/map/learning-map.tsx`

## 1. The graph

The curated graph has 18 concepts with declared dependencies in
`src/content/concepts.json`.

```json
{
  "id": 1,
  "slug": "objetos-identidad-tipo",
  "title": { "es": "Objetos, identidad y tipo", "en": "Objects, identity and type" },
  "prerequisites": [],
  "goalTags": ["fundamentos", "modelo-de-objetos"],
  "lessonSlug": "tipos-primitivos"
}
```

- `prerequisites` is a directed edge: a concept requires its listed concepts.
- The graph is a DAG; a test detects cycles.
- `goalTags` indicates which goals need the concept.
- The current demo groups the 18 concepts into nine lessons.

## 2. Path derivation (target)

```text
1. goals = concepts with goalTag == profile.goalTag
2. path = transitive closure of prerequisites(goals)
3. path -= concepts the diagnostic proves (mastered, or seen with two correct answers)
4. sort topologically by difficulty, then by id
```

Properties:

- **Deterministic**: same input, same path.
- **Justifiable**: every concept is there because it is a goal or a prerequisite
  of a goal.
- **No free editor**: the student accepts, skips or reorders. Skipping a concept
  whose prerequisites are not mastered shows a warning but does not block the
  student.

## 3. Thread tracing

When an attempt fails and the Critic emits a misconception label:

```text
label = "off_by_one_range"
misconceptions.json → prerequisiteConcepts: [10, 11]
candidates = [10, 11] ∩ not mastered
next = the candidate with the lowest position in the graph (the deepest)
thread = path from the failed concept to `next`
```

| Situation | Action | Sentence |
| --- | --- | --- |
| Correct and `mastered` | Next concept in the path | "You mastered `range()`. Continue with lists." |
| Incorrect with label and an unmastered prerequisite | Insert the prerequisite as the next unit plus the thread | "You confused `range(5)` with 1 to 5. That comes from **For loops and range()**, which you have not mastered. Let's go back." |
| Incorrect with label and all prerequisites mastered | Repeat the concept in another format | "The prerequisites are clear; the error is in application. Let's try another way." |
| Incorrect without label | Repeat in another format | "Let's review the concept with another kind of exercise." |
| Two failures | `shaky` plus the deepest unmastered prerequisite | "Two failed attempts. Let's go back to what supports this concept." |

The sentences come from i18n templates with parameters, not from the model. No
latency, no hallucination, and they can be tested.

## 4. The map

### Main view (target)

- Only the **active path** and its **direct prerequisites**. The full 18-node
  graph is noise.
- Hierarchical left-to-right layout with Dagre.
- Colour by state, with a text-safe colour and a container pair per state.
- The **thread** is a highlighted edge, thicker and animated. It respects
  `prefers-reduced-motion`: no animation, only colour.
- The current concept has a pulsing ring, also subject to reduced motion.

### Current implementation

The current `/mapa` page is a module and lesson list with state icons
(available, locked, review, completed). It uses the five state tokens and does
not depend on colour alone. The React Flow graph and the thread are T14.

### Map accessibility

- Each node is a `button` with an `aria-label` that includes its name and state.
- The thread is announced in an `aria-live` region.
- Arrow keys move focus between nodes.
- No state depends on colour alone: each state has an icon.

## 5. Data sent to the client (target)

```ts
type MapData = {
  nodes: { id: number; name: string; status: MasteryStatus; current: boolean }[];
  edges: { from: number; to: number; onThread: boolean }[];
  thread: number[];
};
```

It is computed on the server and passed resolved. The client does not derive the
thread.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/arquitectura/06-curated-content.md`
- `docs/adr/13-prerequisite-map.md`
