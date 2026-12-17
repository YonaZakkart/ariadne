import { beforeEach, expect, it } from "vitest";
import { learningBank, lessonQuestions } from "@/shared/content/learning-bank";
import {
  LEARNING_KEY,
  markViewed,
  startFromZero,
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
  startFromZero();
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
