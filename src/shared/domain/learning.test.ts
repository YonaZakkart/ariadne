import { describe, expect, it } from "vitest";
import {
  activityStats,
  canTakeFinal,
  canTakeLesson,
  currentLearningUnit,
  EMPTY_LEARNING,
  type Evaluation,
  evaluationScore,
  finishEvaluation,
  type Lesson,
  learningMap,
  learningRoute,
  routeComplete,
  unitPassed,
  unlockedTitles,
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
      "2.1": "locked",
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
    expect(learningMap(lessons, done)["2.1"]).toBe("locked");
    const passed = finishEvaluation(done, final(1, 70));
    expect(learningMap(lessons, passed)["2.1"]).toBe("available");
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

function final(unit: number, score = 100): Evaluation {
  return {
    id: `final-${unit}`,
    date: "2026-12-18T12:00:00Z",
    mode: "final",
    unit,
    score,
    answers: [],
  };
}
it("blocks even direct lessons until the preceding final is passed", () => {
  const data = { ...EMPTY_LEARNING, started: true, completed: ["1.1"] };
  expect(currentLearningUnit(lessons, data)).toBe(1);
  expect(canTakeFinal(lessons, data, 1)).toBe(true);
  expect(canTakeFinal(lessons, data, 2)).toBe(false);
  expect(canTakeLesson(lessons[1] as Lesson, lessons, data)).toBe(false);
  expect(unitPassed(finishEvaluation(data, final(1, 69)), 1)).toBe(false);
});
it("keeps final-test remediation after passing a later attempt until lessons are done", () => {
  const ready = { ...EMPTY_LEARNING, started: true, completed: ["1.1"] };
  const failed = finishEvaluation(ready, {
    ...final(1, 60),
    answers: [
      { questionId: "q", lessonId: "1.1", correct: false, confidence: "sure" },
    ],
  });
  expect(learningMap(lessons, failed)["1.1"]).toBe("necessary");
  const passed = finishEvaluation(failed, final(1));
  expect(learningMap(lessons, passed)["2.1"]).toBe("locked");
  expect(canTakeFinal(lessons, passed, 1)).toBe(false);
  const repaired = finishEvaluation(passed, {
    ...final(1),
    mode: "lesson",
    lessonId: "1.1",
  });
  expect(learningMap(lessons, repaired)["2.1"]).toBe("available");
});
it("does not count diagnostic greens as manual activity and preserves streak on a new diagnostic", () => {
  const diagnosed = finishEvaluation(EMPTY_LEARNING, {
    ...baseline,
    score: 100,
    answers: [],
  });
  expect(learningMap(lessons, diagnosed)["1.1"]).toBe("handled");
  expect(activityStats(diagnosed).streak).toBe(0);
  let data = finishEvaluation(diagnosed, {
    ...final(1),
    mode: "lesson",
    lessonId: "1.1",
  });
  data = finishEvaluation(data, {
    ...final(1),
    mode: "lesson",
    lessonId: "1.1",
  });
  expect(data.activity).toHaveLength(1);
  expect(activityStats(data, new Date("2026-12-18T12:00:00")).streak).toBe(1);
  expect(finishEvaluation(data, baseline).activity).toEqual(data.activity);
});
it("requires the route for graduation and all achievements for master", () => {
  const all = [...lessons, { ...(lessons[0] as Lesson), id: "4.1", unit: 4 }];
  const data = {
    ...EMPTY_LEARNING,
    started: true,
    completed: all.map((l) => l.id),
    history: [1, 2, 3, 4].map((unit) => final(unit, 90)),
  };
  expect(routeComplete(all, data)).toBe(true);
  expect(unlockedTitles(all, data)).toContain("graduate");
  expect(unlockedTitles(all, data)).not.toContain("master");
  expect(
    unlockedTitles(all, {
      ...data,
      history: data.history.map((e) => ({ ...e, score: 70 })),
    }),
  ).toContain("graduate");
  expect(
    unlockedTitles(all, { ...data, review: { "1.1": "suggested" } }),
  ).not.toContain("graduate");
});

it("keeps unassessed topics pending instead of marking them passed", () => {
  const diagnosed = {
    ...EMPTY_LEARNING,
    started: true,
    baseline: { ...baseline, unit: 1, score: 100, answers: [] },
  };
  expect(learningMap(lessons, diagnosed)["1.1"]).toBe("available");
  expect(canTakeFinal(lessons, diagnosed, 1)).toBe(false);
});
it("recovers historic manual activity, deduplicates repeats and spans week boundaries", () => {
  const data = {
    ...EMPTY_LEARNING,
    history: [
      {
        ...final(1),
        mode: "lesson" as const,
        lessonId: "1.1",
        date: "2026-12-13T12:00:00",
      },
      {
        ...final(1),
        mode: "lesson" as const,
        lessonId: "1.1",
        date: "2026-12-14T12:00:00",
      },
      {
        ...final(1),
        mode: "lesson" as const,
        lessonId: "1.1",
        date: "2026-12-14T14:00:00",
      },
    ],
  };
  const stats = activityStats(data, new Date("2026-12-15T12:00:00"));
  expect(stats.streak).toBe(2);
  expect(stats.week[0]).toEqual({ date: "2026-12-14", count: 1 });
  expect(stats.week.reduce((sum, day) => sum + day.count, 0)).toBe(1);
});
