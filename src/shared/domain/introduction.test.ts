import { expect, it } from "vitest";
import { diagnosticPool } from "@/shared/content/diagnostic-exercises";
import { lessonQuestions } from "@/shared/content/learning-bank";
import { progression } from "@/shared/content/progression";
import {
  canTakeFinal,
  canTakeLesson,
  currentLearningUnit,
  EMPTY_LEARNING,
  type Evaluation,
  finishEvaluation,
  learningMap,
  learningRoute,
  learningStats,
  sampleQuestions,
  unlockedTitles,
} from "./learning";

it("starts from 0.1 and keeps Fundamentals locked until the introduction is complete", () => {
  let data = { ...EMPTY_LEARNING, started: true };
  expect(currentLearningUnit(progression, data)).toBe(0);
  expect(learningRoute(progression, data)[0]?.id).toBe("0.1");
  const first = progression.find((l) => l.id === "1.1");
  if (!first) throw new Error("Missing Fundamentals");
  expect(canTakeLesson(first, progression, data)).toBe(false);
  for (const lesson of progression.filter((l) => l.unit === 0)) {
    expect(learningRoute(progression, data)[0]?.id).toBe(lesson.id);
    const evaluation: Evaluation = {
      id: lesson.id,
      lessonId: lesson.id,
      date: "2026-12-18",
      unit: 0,
      mode: "lesson",
      score: 100,
      answers: lessonQuestions(lesson.id).map((q) => ({
        questionId: q.id,
        lessonId: lesson.id,
        correct: true,
        confidence: "sure",
      })),
    };
    data = finishEvaluation(data, evaluation);
  }
  expect(currentLearningUnit(progression, data)).toBe(1);
  expect(canTakeFinal(progression, data, 0)).toBe(false);
  expect(canTakeLesson(first, progression, data)).toBe(true);
  expect(unlockedTitles(progression, data)).toEqual([
    "new-python",
    "enthusiast",
  ]);
  expect(learningStats(data).completed).toBe(4);
});

it("recognizes the introduction after diagnosis without adding it to manual completions or assessment pools", () => {
  const data = finishEvaluation(EMPTY_LEARNING, {
    id: "baseline",
    date: "2026-12-18",
    unit: 1,
    mode: "diagnostic",
    score: 0,
    answers: [
      { questionId: "q", lessonId: "1.1", correct: false, confidence: "sure" },
    ],
  });
  const map = learningMap(progression, data);
  expect(
    progression
      .filter((l) => l.unit === 0)
      .every((l) => map[l.id] === "handled"),
  ).toBe(true);
  expect(currentLearningUnit(progression, data)).toBe(1);
  expect(unlockedTitles(progression, data)).toContain("new-python");
  expect(learningStats(data).completed).toBe(0);
  expect(diagnosticPool.every((q) => q.unit > 0)).toBe(true);
  expect(
    sampleQuestions(
      [...lessonQuestions("0.1"), ...diagnosticPool],
      1,
      20,
    ).every((q) => q.unit === 1),
  ).toBe(true);
});

it("keeps introductory tests short and every lesson test within its own topic", () => {
  for (const lesson of progression) {
    const questions = lessonQuestions(lesson.id);
    expect(questions.length).toBeGreaterThan(0);
    expect(
      questions.every(
        (q) => q.lessonId === lesson.id && q.unit === lesson.unit,
      ),
    ).toBe(true);
    if (lesson.unit === 0) {
      expect(questions.length).toBeGreaterThanOrEqual(2);
      expect(questions.length).toBeLessThanOrEqual(3);
      expect(questions.every((q) => q.options?.includes(q.answer))).toBe(true);
    }
  }
  expect(lessonQuestions("3.4").some((q) => q.code?.includes("class "))).toBe(
    false,
  );
});
