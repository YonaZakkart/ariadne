import { describe, expect, it } from "vitest";
import {
  canTakeLesson,
  EMPTY_LEARNING,
  evaluationScore,
  finishEvaluation,
  type Lesson,
  learningMap,
  learningRoute,
} from "./learning";

const lessons: Lesson[] = [1, 2, 3].map((unit) => ({
  id: `${unit}.1`,
  unit,
  title: { es: "", en: "" },
  description: { es: "", en: "" },
  mix: { T: 1, R: 1, C: 1 },
  prerequisites: unit > 1 ? [`${unit - 1}.1`] : [],
  ready: true,
}));
const baseline = {
  id: "1",
  date: "2026-12-16",
  unit: 2,
  mode: "diagnostic" as const,
  score: 0,
  answers: [
    {
      questionId: "q",
      lessonId: "2.1",
      correct: false,
      confidence: "sure" as const,
    },
  ],
};
describe("lesson progression", () => {
  it("scores all six confidence outcomes", () => {
    expect(
      [true, false].flatMap((correct) =>
        (["sure", "somewhat", "guessing"] as const).map((confidence) =>
          evaluationScore([
            { questionId: "q", lessonId: "1.1", correct, confidence },
          ]),
        ),
      ),
    ).toEqual([100, 80, 60, 0, 20, 40]);
  });
  it("traces failed prerequisites and locks later units", () => {
    const data = { ...EMPTY_LEARNING, baseline };
    expect(learningMap(lessons, data)).toEqual({
      "1.1": "suggested",
      "2.1": "necessary",
      "3.1": "locked",
    });
    expect(learningRoute(lessons, data).map((l) => l.id)).toEqual([
      "1.1",
      "2.1",
      "3.1",
    ]);
  });
  it("practice preserves the map and a new diagnostic resets progress", () => {
    const data = { ...EMPTY_LEARNING, baseline, completed: ["1.1"] };
    expect(
      finishEvaluation(data, { ...baseline, mode: "practice" }).baseline,
    ).toBe(baseline);
    expect(finishEvaluation(data, baseline).completed).toEqual([]);
  });
  it("requires reading after failing unseen and prevents repeating passed tests", () => {
    const lesson = lessons[0] as Lesson;
    const data = {
      ...EMPTY_LEARNING,
      history: [{ ...baseline, mode: "lesson" as const, lessonId: "1.1" }],
    };
    expect(canTakeLesson(lesson, lessons, data)).toBe(false);
    expect(canTakeLesson(lesson, lessons, { ...data, viewed: ["1.1"] })).toBe(
      true,
    );
    expect(
      canTakeLesson(lesson, lessons, {
        ...data,
        viewed: ["1.1"],
        completed: ["1.1"],
      }),
    ).toBe(false);
  });
});
