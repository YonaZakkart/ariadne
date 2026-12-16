import { describe, expect, it } from "vitest";

import { classifyGoal, normalizeGoalText, sessionLevelFor } from "./goal";

describe("classifyGoal", () => {
  it("classifies Spanish goals by keywords", () => {
    expect(classifyGoal("Quiero analizar datos de un CSV")).toBe("data");
    expect(classifyGoal("Quiero hacer una web con Flask")).toBe("web");
    expect(classifyGoal("Quiero automatizar archivos")).toBe("automation");
  });

  it("classifies English goals by keywords", () => {
    expect(classifyGoal("I want to analyze data with pandas")).toBe("data");
    expect(classifyGoal("I want to build a website")).toBe("web");
    expect(classifyGoal("I want to automate files")).toBe("automation");
  });

  it("falls back to general when there is no clear keyword", () => {
    expect(classifyGoal("Quiero aprender Python")).toBe("general");
    expect(classifyGoal("")).toBe("general");
  });

  it("ignores accents and case", () => {
    expect(normalizeGoalText("ANÁLISIS de DATOS")).toBe("analisis de datos");
    expect(classifyGoal("automatización")).toBe("automation");
  });
});

describe("sessionLevelFor", () => {
  it("maps the adaptive five-item result to a session level", () => {
    expect(sessionLevelFor(0, 5)).toBe("beginner");
    expect(sessionLevelFor(1, 5)).toBe("beginner");
    expect(sessionLevelFor(2, 5)).toBe("some");
    expect(sessionLevelFor(3, 5)).toBe("some");
    expect(sessionLevelFor(4, 5)).toBe("experienced");
    expect(sessionLevelFor(5, 5)).toBe("experienced");
  });

  it("returns beginner for an empty diagnostic", () => {
    expect(sessionLevelFor(0, 0)).toBe("beginner");
  });
});
