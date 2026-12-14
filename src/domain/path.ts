import type {
  Concept,
  MentorDecision,
  PathItem,
  PathItemStatus,
  PathProfile,
} from "./types";

function difficultyOf(concept: Concept | undefined): number {
  return concept?.difficulty ?? 1;
}

function topologicalOrder(
  remaining: ReadonlySet<number>,
  byId: ReadonlyMap<number, Concept>,
): number[] {
  const indegree = new Map<number, number>();
  const dependents = new Map<number, number[]>();

  for (const id of remaining) {
    const prerequisites = (byId.get(id)?.prerequisites ?? []).filter((item) =>
      remaining.has(item),
    );
    indegree.set(id, prerequisites.length);
    for (const prerequisite of prerequisites) {
      const list = dependents.get(prerequisite) ?? [];
      list.push(id);
      dependents.set(prerequisite, list);
    }
  }

  const ready = [...remaining].filter((id) => (indegree.get(id) ?? 0) === 0);
  const order: number[] = [];

  while (ready.length > 0) {
    ready.sort((left, right) => {
      const byDifficulty =
        difficultyOf(byId.get(left)) - difficultyOf(byId.get(right));
      return byDifficulty !== 0 ? byDifficulty : left - right;
    });

    const id = ready.shift();
    if (id === undefined) break;
    order.push(id);

    for (const dependent of dependents.get(id) ?? []) {
      const next = (indegree.get(dependent) ?? 0) - 1;
      indegree.set(dependent, next);
      if (next === 0) ready.push(dependent);
    }
  }

  // The content graph is validated as a DAG. This fallback keeps the function
  // total and deterministic if a malformed graph reaches it.
  if (order.length < remaining.size) {
    const placed = new Set(order);
    const rest = [...remaining]
      .filter((id) => !placed.has(id))
      .sort((left, right) => left - right);
    order.push(...rest);
  }

  return order;
}

/**
 * Derives the path for a goal: the goal concepts, their transitive
 * prerequisites, minus concepts the diagnostic already demonstrated, ordered
 * topologically by difficulty and then by ID.
 */
export function derivePath(
  concepts: readonly Concept[],
  profile: PathProfile,
): number[] {
  const byId = new Map(concepts.map((concept) => [concept.id, concept]));
  const goals = concepts
    .filter((concept) => concept.goalTags.includes(profile.goalTag))
    .map((concept) => concept.id);

  if (goals.length === 0) return [];

  const closure = new Set<number>();
  const stack = [...goals];

  while (stack.length > 0) {
    const id = stack.pop();
    if (id === undefined || closure.has(id)) continue;
    const concept = byId.get(id);
    if (!concept) continue;
    closure.add(id);
    for (const prerequisite of concept.prerequisites) stack.push(prerequisite);
  }

  const known = new Set(profile.knownConceptIds ?? []);
  const remaining = new Set([...closure].filter((id) => !known.has(id)));

  return topologicalOrder(remaining, byId);
}

export function toPathItems(
  path: readonly number[],
  activeConceptId?: number,
): PathItem[] {
  return path.map((conceptId, position) => ({
    conceptId,
    position,
    status:
      conceptId === activeConceptId
        ? "active"
        : activeConceptId === undefined && position === 0
          ? "active"
          : "pending",
  }));
}

export function skipConcept(
  path: readonly number[],
  conceptId: number,
): number[] {
  return path.filter((id) => id !== conceptId);
}

export interface PlannedPathItem {
  /** Absent for an item the plan inserts. */
  id?: string;
  conceptId: number;
  position: number;
  status: PathItemStatus;
}

/**
 * Applies a Mentor decision to the stored path: `advance` closes the concept
 * and opens the next one, `thread`/`review` open the prerequisite (inserting
 * it before the failed concept when it is not on the path) and `repeat` keeps
 * the concept active. Exactly one item ends up active and positions are
 * renumbered from zero.
 */
export function planPathAfterDecision(
  items: readonly PlannedPathItem[],
  decision: Pick<MentorDecision, "action" | "conceptId" | "nextConceptId">,
): PlannedPathItem[] {
  if (items.length === 0) return [];

  const plan: PlannedPathItem[] = [...items]
    .sort((left, right) => left.position - right.position)
    .map((item) => ({
      ...item,
      status: item.status === "active" ? "pending" : item.status,
    }));
  const indexOf = (conceptId: number) =>
    plan.findIndex((item) => item.conceptId === conceptId);
  const current = indexOf(decision.conceptId);

  const activate = (conceptId: number | null) => {
    if (conceptId === null) return;
    const index = indexOf(conceptId);
    const item = plan[index];
    if (item) item.status = "active";
  };

  if (decision.action === "advance") {
    const item = plan[current];
    if (item) item.status = "done";
    activate(decision.nextConceptId);
  } else if (decision.action === "repeat") {
    activate(decision.conceptId);
  } else if (decision.nextConceptId !== null) {
    if (indexOf(decision.nextConceptId) < 0) {
      const firstOpen = plan.findIndex((item) => item.status !== "done");
      const at = current >= 0 ? current : Math.max(0, firstOpen);
      plan.splice(at, 0, {
        conceptId: decision.nextConceptId,
        position: at,
        status: "active",
      });
    }
    activate(decision.nextConceptId);
  }

  return plan.map((item, position) => ({ ...item, position }));
}
