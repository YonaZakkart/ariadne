import type { Concept } from "./types";

function comparePaths(a: readonly number[], b: readonly number[]): number {
  const length = Math.min(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    const left = a[index] ?? 0;
    const right = b[index] ?? 0;
    if (left !== right) return left - right;
  }
  return a.length - b.length;
}

function buildDependents(concepts: readonly Concept[]): Map<number, number[]> {
  const dependents = new Map<number, number[]>();
  for (const concept of concepts) {
    for (const prerequisite of concept.prerequisites) {
      const list = dependents.get(prerequisite) ?? [];
      list.push(concept.id);
      dependents.set(prerequisite, list);
    }
  }
  for (const list of dependents.values()) list.sort((a, b) => a - b);
  return dependents;
}

/**
 * Returns the shortest path from `toConcept` (the prerequisite) to
 * `fromConcept` (the failed concept), inclusive. On a tie, the path with the
 * lowest concept IDs wins. With no path, returns only the destination.
 */
export function threadTo(
  fromConcept: number,
  toConcept: number,
  concepts: readonly Concept[],
): number[] {
  if (fromConcept === toConcept) return [toConcept];

  const dependents = buildDependents(concepts);
  const queue: number[][] = [[toConcept]];
  const depth = new Map<number, number>([[toConcept, 0]]);
  let best: number[] | null = null;

  while (queue.length > 0) {
    const path = queue.shift();
    if (!path) break;
    const last = path[path.length - 1];
    if (last === undefined) continue;

    if (best && path.length > best.length) break;

    if (last === fromConcept) {
      if (!best || comparePaths(path, best) < 0) best = path;
      continue;
    }

    for (const next of dependents.get(last) ?? []) {
      if (path.includes(next)) continue;
      const nextDepth = path.length;
      const knownDepth = depth.get(next);
      if (knownDepth !== undefined && knownDepth < nextDepth) continue;
      depth.set(next, nextDepth);
      queue.push([...path, next]);
    }
  }

  return best ?? [toConcept];
}
