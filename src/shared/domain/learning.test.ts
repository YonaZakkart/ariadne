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
  it("opens the next unit only when the current unit is fully handled", () => {
    const started = { ...EMPTY_LEARNING, started: true };
    expect(learningMap(lessons, started)["2.1"]).toBe("locked");
    const done = { ...started, completed: ["1.1"] };
    expect(learningMap(lessons, done)["2.1"]).toBe("available");
    expect(learningMap(lessons, done)["3.1"]).toBe("locked");
  });
  it("practice preserves the map and a new diagnostic resets progress", () => {
    const data = { ...EMPTY_LEARNING, baseline, completed: ["1.1"] };
    expect(
      finishEvaluation(data, { ...baseline, mode: "practice" }).baseline,
    ).toBe(baseline);
    expect(finishEvaluation(data, baseline).completed).toEqual([]);
  });
  it("requires reading after failing unseen and allows repeating passed tests", () => {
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
    ).toBe(true);
  });
});

it("keeps later lessons locked while allowing a diagnosed earlier lesson to be reviewed", () => {
  const first = lessons[0];
  const later = lessons[1];
  if (!first || !later) throw new Error("Expected curriculum");
  expect(
    canTakeLesson(later, lessons, { ...EMPTY_LEARNING, started: true }),
  ).toBe(false);
  const data = {
    ...EMPTY_LEARNING,
    started: true,
    baseline: {
      ...baseline,
      answers: [
        {
          questionId: "q1",
          lessonId: "1.1",
          correct: true,
          confidence: "sure" as const,
        },
      ],
    },
  };
  expect(canTakeLesson(first, lessons, data)).toBe(true);
});
