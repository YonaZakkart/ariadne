import { describe, expect, it } from "vitest";

import { buildDiagnosticProfile } from "./diagnostic-api";

const answers = [
  {
    itemId: "q01",
    value: "B",
    confidence: "sure" as const,
    correct: true,
  },
  {
    itemId: "q02",
    value: "B",
    confidence: "sure" as const,
    correct: true,
  },
  {
    itemId: "q03",
    value: "B",
    confidence: "somewhat" as const,
    correct: true,
  },
  {
    itemId: "q04",
    value: "A",
    confidence: "sure" as const,
    correct: false,
  },
  {
    itemId: "q05",
    value: "A",
    confidence: "guessing" as const,
    correct: false,
  },
];

describe("buildDiagnosticProfile", () => {
  it("counts correct answers and blind spots", () => {
    const profile = buildDiagnosticProfile(answers, "es");

    expect(profile.correct).toBe(3);
    expect(profile.total).toBe(5);
    expect(profile.blindSpots).toBe(1);
    expect(profile.solid).toBe(2);
    expect(profile.intuitive).toBe(1);
    expect(profile.level).toBe("some");
    expect(profile.summary).toContain("Intermedio");
  });

  it("returns an English summary when requested", () => {
    const profile = buildDiagnosticProfile(answers, "en");

    expect(profile.summary).toContain("Intermediate");
  });

  it("returns beginner for an empty set", () => {
    const profile = buildDiagnosticProfile([], "es");

    expect(profile.level).toBe("beginner");
    expect(profile.total).toBe(0);
  });
});
