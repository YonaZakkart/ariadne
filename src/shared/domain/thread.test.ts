import { describe, expect, it } from "vitest";

import { threadTo } from "./thread";
import type { Concept } from "./types";

function concept(id: number, prerequisites: number[]): Concept {
  return {
    id,
    slug: `concept-${id}`,
    title: { es: `Concepto ${id}`, en: `Concept ${id}` },
    prerequisites,
    goalTags: ["general"],
  };
}

const concepts: Concept[] = [
  concept(1, []),
  concept(2, [1]),
  concept(3, [2]),
  concept(4, [3]),
  concept(5, [4]),
  concept(6, [5]),
  concept(7, [3]),
];

describe("threadTo", () => {
  it("includes both ends of the thread", () => {
    const path = threadTo(6, 3, concepts);

    expect(path[0]).toBe(3);
    expect(path.at(-1)).toBe(6);
  });

  it("returns the shortest path", () => {
    expect(threadTo(6, 1, concepts)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(threadTo(6, 3, concepts)).toEqual([3, 4, 5, 6]);
  });

  it("returns only the destination when there is no path", () => {
    expect(threadTo(6, 7, concepts)).toEqual([7]);
  });

  it("returns the concept itself when both ends are equal", () => {
    expect(threadTo(3, 3, concepts)).toEqual([3]);
  });
});
