import { describe, expect, it } from "vitest";

import { derivePath, skipConcept, toPathItems } from "./path";
import type { Concept } from "./types";

function concept(
  id: number,
  prerequisites: number[],
  goalTags: string[],
  difficulty: number,
): Concept {
  return {
    id,
    slug: `concept-${id}`,
    title: { es: `Concepto ${id}`, en: `Concept ${id}` },
    prerequisites,
    goalTags,
    difficulty,
  };
}

const concepts: Concept[] = [
  concept(1, [], ["general"], 1),
  concept(2, [1], ["general"], 1),
  concept(3, [2], ["general"], 2),
  concept(4, [3], ["general"], 2),
  concept(5, [4], ["general"], 3),
  concept(6, [5], ["data"], 3),
  concept(7, [3], ["data"], 2),
];

describe("derivePath", () => {
  it("includes every prerequisite of the goal", () => {
    const path = derivePath(concepts, { goalTag: "data" });

    expect(path).toEqual(expect.arrayContaining([1, 2, 3, 4, 5, 6, 7]));
  });

  it("skips demonstrated concepts for an experienced profile", () => {
    const beginner = derivePath(concepts, { goalTag: "data" });
    const experienced = derivePath(concepts, {
      goalTag: "data",
      knownConceptIds: [1, 2, 3],
    });

    expect(beginner.length - experienced.length).toBeGreaterThanOrEqual(3);
    expect(experienced).not.toEqual(expect.arrayContaining([1, 2, 3]));
    expect(experienced).toHaveLength(4);
  });

  it("orders the path topologically", () => {
    const path = derivePath(concepts, { goalTag: "data" });
    const position = new Map(path.map((id, index) => [id, index]));

    for (const item of concepts) {
      if (!position.has(item.id)) continue;
      for (const prerequisite of item.prerequisites) {
        const prerequisitePosition = position.get(prerequisite);
        if (prerequisitePosition === undefined) continue;
        expect(prerequisitePosition).toBeLessThan(
          position.get(item.id) ?? Number.POSITIVE_INFINITY,
        );
      }
    }
  });

  it("returns an empty path for a goal without concepts", () => {
    expect(derivePath(concepts, { goalTag: "web" })).toEqual([]);
  });

  it("keeps the order of the other concepts when one is skipped", () => {
    const path = derivePath(concepts, { goalTag: "data" });
    const skipped = skipConcept(path, 3);

    expect(skipped).toEqual(path.filter((id) => id !== 3));
  });
});

describe("toPathItems", () => {
  it("marks the active concept and keeps positions", () => {
    const items = toPathItems([1, 2, 3], 2);

    expect(items).toEqual([
      { conceptId: 1, position: 0, status: "pending" },
      { conceptId: 2, position: 1, status: "active" },
      { conceptId: 3, position: 2, status: "pending" },
    ]);
  });

  it("marks the first item active when no concept is selected", () => {
    const items = toPathItems([1, 2, 3]);

    expect(items[0]?.status).toBe("active");
    expect(items[1]?.status).toBe("pending");
  });
});
