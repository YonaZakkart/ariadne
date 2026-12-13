import { describe, expect, it } from "vitest";

import { getMentorCopy } from "@/i18n/mentor";

import { initialMastery } from "./mastery";
import { decideNextStep } from "./mentor";
import type {
  AttemptResult,
  Concept,
  MasteryState,
  MasteryStatus,
  MisconceptionInfo,
} from "./types";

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
];
const path = [1, 2, 3, 4, 5, 6];
const misconception: MisconceptionInfo = {
  id: "m1",
  prerequisiteConcepts: [2, 3],
};

function mastery(conceptId: number, status: MasteryStatus): MasteryState {
  return { ...initialMastery(conceptId), status };
}

function attempt(overrides: Partial<AttemptResult> = {}): AttemptResult {
  return {
    correct: true,
    format: "predict_output",
    hintsUsed: 0,
    selfConfidence: "high",
    misconception: null,
    ...overrides,
  };
}

describe("decideNextStep", () => {
  it("advances to the next path concept after mastery", () => {
    const decision = decideNextStep({
      conceptId: 4,
      attempt: attempt(),
      mastery: mastery(4, "mastered"),
      concepts,
      path,
      misconception: null,
      copy: getMentorCopy("es"),
      locale: "es",
    });

    expect(decision.action).toBe("advance");
    expect(decision.nextConceptId).toBe(5);
    expect(decision.thread).toEqual([]);
  });

  it("threads to the deepest unmastered prerequisite", () => {
    const decision = decideNextStep({
      conceptId: 4,
      attempt: attempt({ correct: false, misconception: "m1" }),
      mastery: mastery(4, "practicing"),
      masteryByConcept: { 2: "practicing", 3: "unknown" },
      concepts,
      path,
      misconception,
      copy: getMentorCopy("es"),
      locale: "es",
    });

    expect(decision.action).toBe("thread");
    expect(decision.nextConceptId).toBe(2);
    expect(decision.thread).toEqual([4, 3, 2]);
  });

  it("repeats the concept when all prerequisites are mastered", () => {
    const decision = decideNextStep({
      conceptId: 4,
      attempt: attempt({ correct: false, misconception: "m1" }),
      mastery: mastery(4, "practicing"),
      masteryByConcept: { 2: "mastered", 3: "mastered" },
      concepts,
      path,
      misconception,
      copy: getMentorCopy("es"),
      locale: "es",
    });

    expect(decision.action).toBe("repeat");
    expect(decision.nextConceptId).toBe(4);
    expect(decision.thread).toEqual([]);
    expect(decision.message).toBe(getMentorCopy("es").repeat);
  });

  it("repeats without a label when the Critic emits no misconception", () => {
    const decision = decideNextStep({
      conceptId: 4,
      attempt: attempt({ correct: false }),
      mastery: mastery(4, "practicing"),
      concepts,
      path,
      misconception: null,
      copy: getMentorCopy("es"),
      locale: "es",
    });

    expect(decision.action).toBe("repeat");
    expect(decision.message).toBe(getMentorCopy("es").repeatNoLabel);
  });

  it("reviews the deepest unmastered prerequisite after two failures", () => {
    const decision = decideNextStep({
      conceptId: 4,
      attempt: attempt({ correct: false }),
      mastery: mastery(4, "shaky"),
      masteryByConcept: { 1: "mastered", 2: "practicing", 3: "unknown" },
      concepts,
      path,
      misconception: null,
      copy: getMentorCopy("es"),
      locale: "es",
    });

    expect(decision.action).toBe("review");
    expect(decision.nextConceptId).toBe(2);
    expect(decision.thread).toEqual([4, 3, 2]);
  });

  it("uses the Spanish and English templates", () => {
    const es = decideNextStep({
      conceptId: 4,
      attempt: attempt(),
      mastery: mastery(4, "mastered"),
      concepts,
      path,
      misconception: null,
      copy: getMentorCopy("es"),
      locale: "es",
    });
    const en = decideNextStep({
      conceptId: 4,
      attempt: attempt(),
      mastery: mastery(4, "mastered"),
      concepts,
      path,
      misconception: null,
      copy: getMentorCopy("en"),
      locale: "en",
    });

    expect(es.message).toContain("Dominaste");
    expect(es.message).toContain("Concepto 4");
    expect(en.message).toContain("You mastered");
    expect(en.message).toContain("Concept 4");
  });

  it("uses the path-complete template at the end of the path", () => {
    const decision = decideNextStep({
      conceptId: 6,
      attempt: attempt(),
      mastery: mastery(6, "mastered"),
      concepts,
      path,
      misconception: null,
      copy: getMentorCopy("es"),
      locale: "es",
    });

    expect(decision.nextConceptId).toBeNull();
    expect(decision.message).toContain(getMentorCopy("es").pathComplete);
  });
});
