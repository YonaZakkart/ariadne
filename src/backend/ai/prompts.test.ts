import { describe, expect, it } from "vitest";
import { buildCriticPrompt } from "./prompts/critic";
import { buildProfilePrompt } from "./prompts/profile";
import {
  assertPromptBudget,
  PROMPT_TOKEN_BUDGET,
  promptTokens,
} from "./prompts/shared";
import { buildLessonPrompt, buildTeacherPrompt } from "./prompts/teacher";
import type { Exercise } from "./schemas";

const concept = {
  id: 10,
  title: { es: "Ámbito LEGB", en: "LEGB scope" },
  baseExplanation: {
    es: "Python resuelve nombres en orden local, enclosing, global y built-in.",
    en: "Python resolves names in local, enclosing, global and built-in order.",
  },
  references: [
    {
      title: { es: "Modelo de ejecución", en: "Execution model" },
      url: "https://docs.python.org/3/reference/executionmodel.html",
    },
  ],
};

const exercise: Exercise = {
  id: "B-10",
  conceptId: 10,
  format: "open_explanation",
  prompt: "Explica el orden LEGB.",
  referenceAnswer: "Local, enclosing, global y built-in.",
  rubric: [
    { id: "r1", criterion: "Menciona los cuatro ámbitos", weight: 0.6 },
    { id: "r2", criterion: "Da el orden correcto", weight: 0.4 },
  ],
  allowedMisconceptions: ["m01", "m02"],
};

describe("buildTeacherPrompt", () => {
  const payload = buildTeacherPrompt({
    concept,
    level: "some",
    goalTag: "general",
    locale: "es",
    readingMode: false,
    plainLanguage: false,
    recentMisconceptions: ["m01"],
    allowedMisconceptions: ["m01", "m02"],
  });

  it("includes the concept, the language and the allowed labels", () => {
    expect(payload.prompt).toContain("Ámbito LEGB");
    expect(payload.system).toContain("Spanish");
    expect(payload.prompt).toContain("m01, m02");
    expect(payload.system).toContain("mcq or predict_output");
    expect(payload.system).toContain("open_explanation or code_write");
  });

  it("stays inside the prompt budget", () => {
    expect(promptTokens(payload)).toBeLessThanOrEqual(PROMPT_TOKEN_BUDGET);
  });
});

describe("buildLessonPrompt", () => {
  const payload = buildLessonPrompt({
    concept,
    level: "beginner",
    goalTag: "data",
    locale: "en",
    readingMode: true,
    plainLanguage: false,
    recentMisconceptions: ["m04"],
  });

  it("asks for plain text in the active language", () => {
    expect(payload.system).toContain("Write in English, as plain text");
    expect(payload.system).not.toContain("JSON");
  });

  it("passes the curated explanation and stays within budget", () => {
    expect(payload.prompt).toContain(concept.baseExplanation.en);
    expect(payload.prompt).toContain("Reading mode: on");
    expect(promptTokens(payload)).toBeLessThanOrEqual(PROMPT_TOKEN_BUDGET);
  });
});

describe("buildCriticPrompt labels", () => {
  it("describes each allowed misconception so the Critic can recognise it", () => {
    const payload = buildCriticPrompt({
      conceptTitle: "Ámbito LEGB",
      exercise,
      studentAnswer: "Cada lambda guarda su valor.",
      locale: "es",
      misconceptionLabels: [
        { id: "m01", label: "Los argumentos por defecto se recrean" },
      ],
    });
    expect(payload.prompt).toContain(
      "m01: Los argumentos por defecto se recrean",
    );
    expect(payload.system).toContain("false claim");
  });
});

describe("buildCriticPrompt", () => {
  it("includes the rubric, reference and student answer", () => {
    const payload = buildCriticPrompt({
      conceptTitle: "Ámbito LEGB",
      exercise,
      studentAnswer: "Primero busca en local y luego en global.",
      locale: "es",
    });

    expect(payload.prompt).toContain("r1");
    expect(payload.prompt).toContain("Local, enclosing, global y built-in.");
    expect(payload.prompt).toContain("Primero busca en local");
    expect(payload.system).toContain("criterionScores");
  });

  it("truncates a very long answer", () => {
    const payload = buildCriticPrompt({
      conceptTitle: "Ámbito LEGB",
      exercise,
      studentAnswer: "a".repeat(3000),
      locale: "es",
    });

    expect(payload.prompt.length).toBeLessThan(2500);
    expect(payload.prompt).toContain("truncated");
  });
});

describe("buildProfilePrompt", () => {
  it("includes the goal and the allowed tags", () => {
    const payload = buildProfilePrompt({
      goalText: "Quiero analizar datos de un CSV",
      diagnostic: { correct: 3, total: 5, blindSpots: 1 },
      locale: "es",
      allowedGoalTags: ["data", "web", "automation", "general"],
    });

    expect(payload.prompt).toContain("Quiero analizar datos");
    expect(payload.system).toContain("data, web, automation, general");
    expect(promptTokens(payload)).toBeLessThanOrEqual(PROMPT_TOKEN_BUDGET);
  });
});

describe("assertPromptBudget", () => {
  it("throws when the prompt is over the budget", () => {
    expect(() =>
      assertPromptBudget({
        system: "x".repeat(1000),
        prompt: "y".repeat(6000),
      }),
    ).toThrow(/budget/);
  });
});
