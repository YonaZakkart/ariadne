import { describe, expect, it, vi } from "vitest";
import draft from "@/shared/content/eval/critic-cases.json";
import {
  evaluateCriticCases,
  evaluationFileSchema,
  renderCriticReport,
  resolveEvaluationCase,
} from "./evaluation";

const baseline = evaluationFileSchema.parse(draft);

describe("Critic evaluation baseline", () => {
  it("contains 20 valid cases referencing current curated exercises", () => {
    expect(baseline.cases).toHaveLength(20);
    for (const item of baseline.cases)
      expect(resolveEvaluationCase(item).exercise.id).toBe(item.exerciseId);
  });

  it("rejects an incorrect distribution or duplicate case ids", () => {
    expect(
      evaluationFileSchema.safeParse({ ...draft, cases: draft.cases.slice(1) })
        .success,
    ).toBe(false);
    expect(
      evaluationFileSchema.safeParse({
        ...draft,
        cases: draft.cases.map((item) => ({ ...item, id: "C01" })),
      }).success,
    ).toBe(false);
  });

  it("rejects labels that the referenced exercise does not allow", () => {
    const first = baseline.cases[0];
    if (!first) throw new Error("Expected first evaluation case");
    expect(() =>
      resolveEvaluationCase({
        ...first,
        expectedVerdict: { correct: false, misconception: "m12" },
      }),
    ).toThrow();
  });

  it("requires human approval before invoking the model", async () => {
    const judge = vi.fn();
    await expect(
      evaluateCriticCases(
        {
          ...baseline,
          humanReview: {
            status: "pending",
            reviewedBy: null,
            reviewedAt: null,
          },
        },
        judge,
      ),
    ).rejects.toThrow(/human review/i);
    expect(judge).not.toHaveBeenCalled();
  });
});

describe("Critic agreement", () => {
  const reviewed = {
    ...baseline,
    humanReview: {
      status: "reviewed" as const,
      reviewedBy: "test-reviewer",
      reviewedAt: "2026-12-16",
    },
  };

  it.each([
    [17, true],
    [16, false],
  ] as const)("requires at least 17/20 joint matches (%i)", async (matches, passed) => {
    let index = 0;
    const result = await evaluateCriticCases(reviewed, async (input) => {
      const item = baseline.cases[index++];
      if (!item || index > matches) return null;
      return {
        provider: "groq",
        verdict: {
          ...item.expectedVerdict,
          score: item.expectedVerdict.correct ? 1 : 0,
          feedback: "Synthetic test feedback",
          criterionScores: input.exercise.rubric.map((criterion) => ({
            id: criterion.id,
            met: item.expectedVerdict.correct,
          })),
        },
      };
    });
    expect(result.jointMatches).toBe(matches);
    expect(result.passed).toBe(passed);
  });

  it("counts thrown provider failures and excludes their raw cause from the report", async () => {
    const result = await evaluateCriticCases(reviewed, async () => {
      throw new Error("private-answer secret-key");
    });
    expect(result.unavailable).toBe(20);
    expect(renderCriticReport(result)).not.toMatch(/private-answer|secret-key/);
  });

  it("counts unavailable cases as disagreements instead of dropping them", async () => {
    const result = await evaluateCriticCases(reviewed, async () => null);
    expect(result.total).toBe(20);
    expect(result.unavailable).toBe(20);
    expect(result.jointMatches).toBe(0);
    expect(result.passed).toBe(false);
    const report = renderCriticReport(result);
    expect(report).toContain("0/20");
    expect(report).toContain("unavailable");
  });

  it("uses production normalization and requires both fields to match per case", async () => {
    const result = await evaluateCriticCases(reviewed, async (input) => ({
      provider: "groq",
      verdict: {
        correct: false,
        score: 0,
        misconception: "not-in-taxonomy",
        feedback: "Synthetic test feedback",
        criterionScores: input.exercise.rubric.map((criterion) => ({
          id: criterion.id,
          met: true,
        })),
      },
    }));
    expect(result.correctMatches).toBe(8);
    expect(result.labelMatches).toBe(12);
    expect(result.jointMatches).toBe(8);
    expect(result.passed).toBe(false);
    expect(result.rows[0]?.actual).toEqual({
      correct: true,
      misconception: null,
    });
  });

  it("never supplies expected verdicts or review notes to the judge", async () => {
    const judge = vi.fn().mockResolvedValue(null);
    await evaluateCriticCases(reviewed, judge);
    expect(Object.keys(judge.mock.calls[0]?.[0]).sort()).toEqual([
      "conceptTitle",
      "exercise",
      "locale",
      "misconceptionLabels",
      "studentAnswer",
    ]);
  });
});
