import { describe, expect, it } from "vitest";
import { z } from "zod";

import {
  type CriticVerdict,
  criticVerdictSchema,
  type Exercise,
  exerciseSchema,
  profileSchema,
  sanitizeUnit,
  unitFromWire,
  unitSchema,
  unitWireSchema,
  validateCriticVerdict,
} from "./schemas";

const exerciseA: Exercise = {
  id: "A-10",
  conceptId: 10,
  format: "mcq",
  prompt: "¿Qué valores produce range(5)?",
  options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "Error"],
  correct: "0, 1, 2, 3, 4",
  referenceAnswer: "range(5) produce 0, 1, 2, 3 y 4.",
  rubric: [
    {
      id: "r1",
      criterion: "Excluye el límite superior",
      weight: 0.6,
    },
    { id: "r2", criterion: "Empieza en cero", weight: 0.4 },
  ],
  allowedMisconceptions: ["m01", "m02"],
};

const exerciseB: Exercise = {
  id: "B-10",
  conceptId: 10,
  format: "open_explanation",
  prompt: "Explica por qué range(5) no incluye el 5.",
  referenceAnswer: "Porque el límite superior es exclusivo.",
  rubric: [
    {
      id: "r1",
      criterion: "Menciona el límite exclusivo",
      weight: 0.7,
    },
    { id: "r2", criterion: "Da un ejemplo", weight: 0.3 },
  ],
  allowedMisconceptions: ["m01"],
};

const validUnit = {
  explanation: "x".repeat(80),
  exerciseA,
  exerciseB,
};

describe("exerciseSchema", () => {
  it("accepts a valid mcq exercise", () => {
    expect(exerciseSchema.parse(exerciseA).format).toBe("mcq");
  });

  it("rejects an mcq without four options", () => {
    expect(
      exerciseSchema.safeParse({ ...exerciseA, options: ["a", "b"] }).success,
    ).toBe(false);
  });

  it("rejects a correct option outside the options", () => {
    expect(
      exerciseSchema.safeParse({ ...exerciseA, correct: "otra" }).success,
    ).toBe(false);
  });
});

describe("unitSchema", () => {
  it("accepts a deterministic A and an open B", () => {
    expect(unitSchema.parse(validUnit).exerciseB.format).toBe(
      "open_explanation",
    );
  });

  it("rejects the same format in both exercises", () => {
    expect(
      unitSchema.safeParse({
        ...validUnit,
        exerciseB: { ...exerciseA, id: "B-10" },
      }).success,
    ).toBe(false);
  });

  it("rejects an open exercise A", () => {
    expect(
      unitSchema.safeParse({
        ...validUnit,
        exerciseA: { ...exerciseB, id: "A-10" },
        exerciseB: exerciseA,
      }).success,
    ).toBe(false);
  });

  it("rejects a deterministic exercise B", () => {
    expect(
      unitSchema.safeParse({
        ...validUnit,
        exerciseB: { ...exerciseA, id: "B-10" },
      }).success,
    ).toBe(false);
  });
});

describe("validateCriticVerdict", () => {
  const verdict: CriticVerdict = {
    correct: true,
    score: 1,
    misconception: "m99",
    feedback: "Revisa el límite.",
    criterionScores: [
      { id: "r1", met: true },
      { id: "r2", met: false },
      { id: "unknown", met: true },
    ],
  };

  it("discards a misconception outside the allowed list", () => {
    expect(validateCriticVerdict(verdict, exerciseA).misconception).toBeNull();
  });

  it("keeps an allowed misconception", () => {
    expect(
      validateCriticVerdict({ ...verdict, misconception: "m01" }, exerciseA)
        .misconception,
    ).toBe("m01");
  });

  it("never marks an answer correct when it shows an allowed misconception", () => {
    const result = validateCriticVerdict(
      { ...verdict, misconception: "m01" },
      exerciseA,
    );
    expect(result.correct).toBe(false);
  });

  it("derives correct and score from the rubric", () => {
    const result = validateCriticVerdict(verdict, exerciseA);

    expect(result.correct).toBe(true);
    expect(result.score).toBeCloseTo(0.6);
    expect(result.criterionScores).toEqual([
      { id: "r1", met: true },
      { id: "r2", met: false },
    ]);
  });

  it("fills a missing criterion as not met", () => {
    const result = validateCriticVerdict(
      { ...verdict, criterionScores: [{ id: "r1", met: true }] },
      exerciseA,
    );

    expect(result.criterionScores).toContainEqual({ id: "r2", met: false });
  });
});

describe("sanitizeUnit", () => {
  it("forces the concept and filters the allowed labels", () => {
    const unit = unitSchema.parse({
      ...validUnit,
      exerciseA: {
        ...exerciseA,
        conceptId: 99,
        allowedMisconceptions: ["m01", "m99"],
      },
    });

    const sanitized = sanitizeUnit(unit, {
      conceptId: 10,
      allowedMisconceptions: ["m01", "m02"],
    });

    expect(sanitized.exerciseA.conceptId).toBe(10);
    expect(sanitized.exerciseA.allowedMisconceptions).toEqual(["m01"]);
  });

  it("falls back to the full allowed list when the model returns none", () => {
    const unit = unitSchema.parse({
      ...validUnit,
      exerciseA: { ...exerciseA, allowedMisconceptions: ["m99"] },
    });

    const sanitized = sanitizeUnit(unit, {
      conceptId: 10,
      allowedMisconceptions: ["m01", "m02"],
    });

    expect(sanitized.exerciseA.allowedMisconceptions).toEqual(["m01", "m02"]);
  });
});

describe("criticVerdictSchema and profileSchema", () => {
  it("accepts a valid verdict", () => {
    expect(
      criticVerdictSchema.parse({
        correct: false,
        score: 0.2,
        misconception: "m01",
        feedback: "Falta el límite.",
        criterionScores: [{ id: "r1", met: false }],
      }).misconception,
    ).toBe("m01");
  });

  it("accepts a valid profile", () => {
    expect(
      profileSchema.parse({
        goalTag: "data",
        summary: "Empezarás por los fundamentos de datos.",
      }).goalTag,
    ).toBe("data");
  });
});

describe("unitWireSchema", () => {
  function requiredEverywhere(node: unknown): string[] {
    if (typeof node !== "object" || node === null) return [];
    const record = node as Record<string, unknown>;
    const missing: string[] = [];
    if (record.type === "object" && record.properties) {
      const keys = Object.keys(record.properties as object);
      const required = new Set((record.required as string[] | undefined) ?? []);
      missing.push(...keys.filter((key) => !required.has(key)));
    }
    for (const value of Object.values(record)) {
      missing.push(...requiredEverywhere(value));
    }
    return missing;
  }

  it("lists every property as required, as Groq strict mode demands", () => {
    expect(requiredEverywhere(z.toJSONSchema(unitWireSchema))).toEqual([]);
  });

  it("converts nulls back into the internal unit shape", () => {
    const wire = {
      explanation: "x".repeat(90),
      exerciseA: {
        id: "A-4",
        conceptId: 4,
        format: "predict_output" as const,
        prompt: "What does it print?",
        options: null,
        correct: "[1, 2]",
        referenceAnswer: "[1, 2]",
        rubric: [
          { id: "c1", criterion: "Exact output", weight: 1 },
          { id: "c2", criterion: "No hints", weight: 0 },
        ],
        allowedMisconceptions: ["m01"],
      },
      exerciseB: {
        id: "B-4",
        conceptId: 4,
        format: "open_explanation" as const,
        prompt: "Explain the default argument.",
        options: null,
        correct: null,
        referenceAnswer: "Evaluated once.",
        rubric: [
          { id: "c1", criterion: "Evaluated once", weight: 0.6 },
          { id: "c2", criterion: "None pattern", weight: 0.4 },
        ],
        allowedMisconceptions: ["m01"],
      },
    };

    const unit = unitFromWire(unitWireSchema.parse(wire));

    expect(unit.exerciseA.options).toBeUndefined();
    expect(
      unitFromWire({
        ...wire,
        exerciseA: { ...wire.exerciseA, options: ["a", "b", "c", "d"] },
      }).exerciseA.options,
    ).toBeUndefined();
    expect(unit.exerciseB.correct).toBeUndefined();
    expect(unitSchema.safeParse(unit).success).toBe(true);
  });

  it("rejects a wire unit whose exercises share a format", () => {
    const result = unitWireSchema.safeParse({
      explanation: "x".repeat(90),
      exerciseA: {
        id: "A-4",
        conceptId: 4,
        format: "open_explanation",
        prompt: "Explain it please.",
        options: null,
        correct: null,
        referenceAnswer: "r",
        rubric: [
          { id: "c1", criterion: "abc", weight: 1 },
          { id: "c2", criterion: "abc", weight: 0 },
        ],
        allowedMisconceptions: [],
      },
      exerciseB: {
        id: "B-4",
        conceptId: 4,
        format: "open_explanation",
        prompt: "Explain it again.",
        options: null,
        correct: null,
        referenceAnswer: "r",
        rubric: [
          { id: "c1", criterion: "abc", weight: 1 },
          { id: "c2", criterion: "abc", weight: 0 },
        ],
        allowedMisconceptions: [],
      },
    });
    expect(result.success).toBe(false);
  });
});
