import { beforeEach, expect, it, vi } from "vitest";
import { learningBank, lessonQuestions } from "@/shared/content/learning-bank";
import { startAtFundamentals } from "../../../../tests/learning-fixtures";
import {
  LEARNING_KEY,
  markViewed,
  resetLearningProgress,
  submitEvaluation,
  updateProfile,
} from "./learning-store";

beforeEach(() => localStorage.clear());
it("persists a local profile and complete diagnostic across reloads", () => {
  expect(updateProfile("Ana")).toBe(true);
  const qs = learningBank.filter((q) => q.unit === 1).slice(0, 10);
  const result = submitEvaluation(
    qs,
    qs.map((q) => ({ value: q.answer, confidence: "sure" })),
    1,
    "diagnostic",
  );
  expect(result?.score).toBe(100);
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.name).toBe("Ana");
  expect(saved.baseline.answers).toHaveLength(10);
});
it("blocks failed unread tests, unlocks after reading and permits passed-test review", () => {
  updateProfile("Ana");
  startAtFundamentals();
  const qs = lessonQuestions("1.1");
  expect(
    submitEvaluation(
      qs,
      qs.map(() => ({ value: "wrong", confidence: "sure" })),
      1,
      "lesson",
      "1.1",
    )?.score,
  ).toBe(0);
  expect(
    submitEvaluation(
      qs,
      qs.map((q) => ({ value: q.answer, confidence: "sure" })),
      1,
      "lesson",
      "1.1",
    ),
  ).toBeNull();
  markViewed("1.1");
  expect(
    submitEvaluation(
      qs,
      qs.map((q) => ({ value: q.answer, confidence: "sure" })),
      1,
      "lesson",
      "1.1",
    )?.score,
  ).toBe(100);
  expect(
    submitEvaluation(
      qs,
      qs.map((q) => ({ value: q.answer, confidence: "sure" })),
      1,
      "lesson",
      "1.1",
    )?.score,
  ).toBe(100);
});

it("keeps profile, preferences and manual activity while resetting progression and titles", async () => {
  const { saveLearning, resetLearningProgress } = await import(
    "./learning-store"
  );
  const { EMPTY_LEARNING } = await import("@/shared/domain/learning");
  localStorage.setItem("ariadne.theme", "light");
  const activity = [{ date: "2026-12-18", lessonId: "1.1" }];
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    photo: "photo",
    cover: "cover",
    title: "unit-1",
    earnedTitles: ["unit-1"],
    activity,
    started: true,
    completed: ["1.1"],
  });
  expect(resetLearningProgress()).toBe(true);
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved).toMatchObject({
    name: "Ana",
    photo: "photo",
    cover: "cover",
    activity,
    started: false,
    completed: [],
    history: [],
  });
  expect(saved.title).toBeUndefined();
  expect(saved.earnedTitles).toEqual([]);
  expect(localStorage.getItem("ariadne.theme")).toBe("light");
});
it("rejects a locked title and stores an earned title with both photos", async () => {
  const { saveLearning } = await import("./learning-store");
  const { EMPTY_LEARNING } = await import("@/shared/domain/learning");
  saveLearning({ ...EMPTY_LEARNING, name: "Ana", earnedTitles: ["unit-1"] });
  expect(updateProfile("Ana", "photo", "cover", "master")).toBe(true);
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").title,
  ).toBeUndefined();
  expect(updateProfile("Ana", "photo", "cover", "unit-1")).toBe(true);
  expect(JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}")).toMatchObject({
    title: "unit-1",
    photo: "photo",
    cover: "cover",
  });
  expect(updateProfile(" ")).toBe(false);
});
it("guards direct final submissions and keeps free practice from changing the map", async () => {
  const { saveLearning } = await import("./learning-store");
  const { EMPTY_LEARNING, sampleQuestions } = await import(
    "@/shared/domain/learning"
  );
  const { diagnosticPool } = await import(
    "@/shared/content/diagnostic-exercises"
  );
  const { progression } = await import("@/shared/content/progression");
  startAtFundamentals();
  const qs = sampleQuestions(
    diagnosticPool.filter((q) => q.unit === 1),
    1,
    20,
  );
  const answers = qs.map((q) => ({
    value: q.answer,
    confidence: "sure" as const,
  }));
  expect(submitEvaluation(qs, answers, 1, "final")).toBeNull();
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    started: true,
    completed: progression.filter((l) => l.unit <= 1).map((l) => l.id),
  });
  expect(submitEvaluation(qs, answers, 1, "final")?.score).toBe(100);
  const before = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(before.earnedTitles).toContain("unit-1");
  submitEvaluation(
    qs,
    qs.map(() => ({ value: "wrong", confidence: "sure" })),
    1,
    "practice",
  );
  const after = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(after.review).toEqual(before.review);
  expect(after.completed).toEqual(before.completed);
});

it("keeps active test drafts if resetting progress fails to save", () => {
  localStorage.setItem("ariadne.study.v1.quiz.lesson.0.0.1", "draft");
  const blocked = vi
    .spyOn(Storage.prototype, "setItem")
    .mockImplementation(() => {
      throw new Error("Storage blocked");
    });
  try {
    expect(resetLearningProgress()).toBe(false);
    expect(localStorage.getItem("ariadne.study.v1.quiz.lesson.0.0.1")).toBe(
      "draft",
    );
  } finally {
    blocked.mockRestore();
  }
});

it("does not announce historical hydration or an award that failed to persist", async () => {
  const { subscribeAchievementAwards } = await import("./achievement-events");
  const { saveLearning } = await import("./learning-store");
  const { EMPTY_LEARNING } = await import("@/shared/domain/learning");
  const notify = vi.fn();
  const unsubscribe = subscribeAchievementAwards(notify);
  try {
    saveLearning(
      { ...EMPTY_LEARNING, name: "Ana", completed: ["0.1"] },
      { notify: false },
    );
    expect(notify).not.toHaveBeenCalled();
    const blocked = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    try {
      expect(
        saveLearning({
          ...EMPTY_LEARNING,
          name: "Ana",
          completed: ["0.1", "0.2", "0.3", "0.4"],
        }),
      ).toBe(false);
    } finally {
      blocked.mockRestore();
    }
    expect(notify).not.toHaveBeenCalled();
  } finally {
    unsubscribe();
  }
});
