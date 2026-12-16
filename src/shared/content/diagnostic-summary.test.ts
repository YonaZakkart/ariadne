import { describe, expect, it } from "vitest";

import { allLessons } from "@/shared/content/curriculum";
import {
  type DiagnosticAnswer,
  demoDiagnosticAnswers,
  diagnosticQuestions,
} from "@/shared/content/diagnostic";
import {
  isValidAnswers,
  summarizeDiagnostic,
} from "@/shared/domain/diagnostic";

const allCorrect: DiagnosticAnswer[] = diagnosticQuestions.map((question) => {
  const option = question.options.find((candidate) => candidate.correct);
  if (!option) throw new Error(`Question ${question.id} has no correct option`);
  return { questionId: question.id, optionId: option.id, confidence: "sure" };
});

describe("summarizeDiagnostic with the curated bank", () => {
  it("reproduces the demo report shown in the diagnostic screen", () => {
    const summary = summarizeDiagnostic(
      demoDiagnosticAnswers,
      diagnosticQuestions,
      allLessons,
    );

    expect(summary.total).toBe(10);
    expect(summary.solid).toBe(5);
    expect(summary.intuitive).toBe(2);
    expect(summary.blindSpots).toBe(3);
    expect(summary.level).toBe("Intermedio");
    expect(summary.recommendations.map((item) => item.slug)).toEqual([
      "mutabilidad",
      "tuplas-hashables",
      "ambito-legb",
    ]);
    expect(
      summary.recommendations.filter((item) => item.priority),
    ).toHaveLength(2);
  });

  it("assigns the advanced level when every answer is solid", () => {
    const summary = summarizeDiagnostic(
      allCorrect,
      diagnosticQuestions,
      allLessons,
    );

    expect(summary.solid).toBe(10);
    expect(summary.blindSpots).toBe(0);
    expect(summary.level).toBe("Avanzado");
  });

  it("counts only answered questions while keeping the full total", () => {
    const summary = summarizeDiagnostic(
      allCorrect.slice(0, 2),
      diagnosticQuestions,
      allLessons,
    );

    expect(summary.solid).toBe(2);
    expect(summary.total).toBe(10);
    expect(summary.level).toBe("Básico");
  });

  it("uses the provided topic labels", () => {
    const summary = summarizeDiagnostic(
      demoDiagnosticAnswers,
      diagnosticQuestions,
      allLessons,
      { mutabilidad: "reference mutability" },
    );

    expect(summary.recommendations[0]?.topic).toBe("reference mutability");
  });
});

describe("isValidAnswers with the curated bank", () => {
  it("accepts the demo answer set", () => {
    expect(isValidAnswers(demoDiagnosticAnswers, diagnosticQuestions)).toBe(
      true,
    );
  });

  it("rejects unknown questions, options and confidence values", () => {
    expect(
      isValidAnswers(
        [{ questionId: "nope", optionId: "A", confidence: "sure" }],
        diagnosticQuestions,
      ),
    ).toBe(false);
    expect(
      isValidAnswers(
        [{ questionId: "q01", optionId: "Z", confidence: "sure" }],
        diagnosticQuestions,
      ),
    ).toBe(false);
    expect(
      isValidAnswers(
        [{ questionId: "q01", optionId: "A", confidence: "maybe" }],
        diagnosticQuestions,
      ),
    ).toBe(false);
    expect(isValidAnswers("not an array", diagnosticQuestions)).toBe(false);
  });
});
