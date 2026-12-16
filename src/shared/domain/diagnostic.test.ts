import { describe, expect, it } from "vitest";

import {
  isValidAnswers,
  nextAdaptiveQuestion,
  nextDifficulty,
  summarizeDiagnostic,
} from "./diagnostic";
import type { DiagnosticAnswer, DiagnosticQuestion, LessonInfo } from "./types";

const questions: DiagnosticQuestion[] = [
  {
    id: "easy-1",
    difficulty: "easy",
    lessonSlug: "tipos-primitivos",
    options: [
      { id: "A", correct: true },
      { id: "B", correct: false },
    ],
  },
  {
    id: "medium-1",
    difficulty: "medium",
    lessonSlug: "mutabilidad",
    options: [
      { id: "A", correct: true },
      { id: "B", correct: false },
    ],
  },
  {
    id: "hard-1",
    difficulty: "hard",
    lessonSlug: "comprensiones",
    options: [
      { id: "A", correct: true },
      { id: "B", correct: false },
    ],
  },
];

const lessons: LessonInfo[] = [
  {
    slug: "tipos-primitivos",
    code: "01.1",
    title: "Tipos primitivos",
    description: "Identidad y tipo.",
    module: { code: "01", title: "Básico" },
    review: true,
  },
  {
    slug: "mutabilidad",
    code: "01.2",
    title: "Mutabilidad",
    description: "Referencias y alias.",
    module: { code: "01", title: "Básico" },
    review: true,
  },
  {
    slug: "comprensiones",
    code: "02.1",
    title: "Comprensiones",
    description: "Evaluación perezosa.",
    module: { code: "02", title: "Intermedio" },
  },
];

const answers: DiagnosticAnswer[] = [
  { questionId: "medium-1", optionId: "A", confidence: "sure" },
  { questionId: "easy-1", optionId: "B", confidence: "sure" },
  { questionId: "hard-1", optionId: "A", confidence: "guessing" },
];

describe("summarizeDiagnostic", () => {
  it("counts solid, intuitive and blind-spot answers", () => {
    const summary = summarizeDiagnostic(answers, questions, lessons);

    expect(summary.total).toBe(3);
    expect(summary.correct).toBe(2);
    expect(summary.solid).toBe(1);
    expect(summary.intuitive).toBe(1);
    expect(summary.blindSpots).toBe(1);
    expect(summary.other).toBe(0);
    expect(summary.level).toBe("Básico");
  });

  it("prioritises blind spots and sorts recommendations", () => {
    const summary = summarizeDiagnostic(answers, questions, lessons);

    expect(summary.recommendations.map((item) => item.slug)).toEqual([
      "tipos-primitivos",
      "mutabilidad",
      "comprensiones",
    ]);
    expect(summary.recommendations[0]?.priority).toBe(true);
  });

  it("uses the provided topic labels", () => {
    const summary = summarizeDiagnostic(answers, questions, lessons, {
      mutabilidad: "reference mutability",
    });

    expect(summary.recommendations[1]?.topic).toBe("reference mutability");
  });

  it("counts only answered questions while keeping the full total", () => {
    const summary = summarizeDiagnostic(
      answers.slice(0, 1),
      questions,
      lessons,
    );

    expect(summary.solid).toBe(1);
    expect(summary.total).toBe(3);
  });
});

describe("isValidAnswers", () => {
  it("accepts a valid answer set", () => {
    expect(isValidAnswers(answers, questions)).toBe(true);
  });

  it("rejects unknown questions, options and confidence values", () => {
    expect(
      isValidAnswers(
        [{ questionId: "nope", optionId: "A", confidence: "sure" }],
        questions,
      ),
    ).toBe(false);
    expect(
      isValidAnswers(
        [{ questionId: "easy-1", optionId: "Z", confidence: "sure" }],
        questions,
      ),
    ).toBe(false);
    expect(
      isValidAnswers(
        [{ questionId: "easy-1", optionId: "A", confidence: "maybe" }],
        questions,
      ),
    ).toBe(false);
    expect(isValidAnswers("not an array", questions)).toBe(false);
  });
});

describe("adaptive diagnostic", () => {
  it("moves difficulty up after a correct answer and down after a wrong one", () => {
    expect(nextDifficulty("medium", true)).toBe("hard");
    expect(nextDifficulty("medium", false)).toBe("easy");
    expect(nextDifficulty("easy", false)).toBe("easy");
    expect(nextDifficulty("hard", true)).toBe("hard");
  });

  it("starts at medium difficulty", () => {
    expect(nextAdaptiveQuestion(questions, [])?.id).toBe("medium-1");
  });

  it("follows the answer to the next difficulty", () => {
    const correctMedium: DiagnosticAnswer = {
      questionId: "medium-1",
      optionId: "A",
      confidence: "sure",
    };
    const wrongMedium: DiagnosticAnswer = {
      questionId: "medium-1",
      optionId: "B",
      confidence: "sure",
    };

    expect(nextAdaptiveQuestion(questions, [correctMedium])?.id).toBe("hard-1");
    expect(nextAdaptiveQuestion(questions, [wrongMedium])?.id).toBe("easy-1");
  });

  it("stops after the item limit", () => {
    const fiveAnswers: DiagnosticAnswer[] = [
      { questionId: "easy-1", optionId: "A", confidence: "sure" },
      { questionId: "medium-1", optionId: "A", confidence: "sure" },
      { questionId: "hard-1", optionId: "A", confidence: "sure" },
      { questionId: "extra-1", optionId: "A", confidence: "sure" },
      { questionId: "extra-2", optionId: "A", confidence: "sure" },
    ];

    expect(nextAdaptiveQuestion(questions, fiveAnswers)).toBeNull();
  });
});
