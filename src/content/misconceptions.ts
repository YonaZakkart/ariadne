import rawMisconceptions from "./misconceptions.json";
import type { Misconception } from "./types";

export const misconceptions = rawMisconceptions as unknown as Misconception[];

export const misconceptionById = new Map(
  misconceptions.map((misconception) => [misconception.id, misconception]),
);

/**
 * Labels the Critic may emit for a concept: the misconceptions rooted in it,
 * or, when none is, the ones that list it as a prerequisite.
 */
export function allowedMisconceptionsFor(conceptId: number): string[] {
  const own = misconceptions.filter((item) => item.conceptId === conceptId);
  const related =
    own.length > 0
      ? own
      : misconceptions.filter((item) =>
          item.prerequisiteConcepts.includes(conceptId),
        );
  return related.map((item) => item.id);
}
