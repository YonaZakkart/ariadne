import { expect, it } from "vitest";
import { sampleQuestions } from "@/shared/domain/learning";
import { learningBank, lessonQuestions } from "./learning-bank";
import { lessonPages } from "./lesson-pages";
import { progression } from "./progression";

it("has the specified curriculum and Unit 1 available", () => {
  expect(
    [1, 2, 3, 4].map((u) => progression.filter((l) => l.unit === u).length),
  ).toEqual([10, 10, 11, 10]);
  expect(progression.filter((l) => l.ready).map((l) => l.id)).toEqual([
    "1.1",
    "1.2",
    "1.3",
    "1.4",
    "1.5",
    "1.6",
    "1.7",
    "1.8",
    "1.9",
    "1.10",
    "2.1",
    "2.2",
    "2.3",
    "2.4",
    "2.5",
    "2.6",
    "2.7",
    "2.8",
    "2.9",
    "2.10",
  ]);
  expect(new Set(progression.map((l) => l.id)).size).toBe(41);
  for (const lesson of progression)
    for (const id of lesson.prerequisites)
      expect(progression.some((l) => l.id === id)).toBe(true);
});
it("gives every ready lesson three reading pages", () => {
  for (const lesson of progression.filter((l) => l.ready)) {
    expect(lessonPages[lesson.id]?.pages).toHaveLength(3);
  }
});

it("provides 40–50 unique questions per unit and no repeated diagnostic items", () => {
  expect(new Set(learningBank.map((q) => q.id)).size).toBe(learningBank.length);
  for (const unit of [1, 2, 3, 4]) {
    const pool = learningBank.filter((q) => q.unit === unit);
    expect(pool.length).toBeGreaterThanOrEqual(40);
    expect(pool.length).toBeLessThanOrEqual(50);
    for (const count of [10, 15, 20]) {
      const qs = sampleQuestions(learningBank, unit, count);
      expect(qs).toHaveLength(count);
      expect(new Set(qs.map((q) => q.id)).size).toBe(count);
      expect(
        qs.every((q) => q.unit === unit || (unit === 2 && q.unit === 1)),
      ).toBe(true);
    }
  }
});
it("matches the exact assessment mix for lessons 1.1 and 1.2", () => {
  for (const id of ["1.1", "1.2"]) {
    const lesson = progression.find((l) => l.id === id);
    for (const kind of ["T", "R", "C"] as const)
      expect(lessonQuestions(id).filter((q) => q.kind === kind).length).toBe(
        lesson?.mix[kind],
      );
  }
});

it("keeps the first assessments within assignment, literals and basic arithmetic", () => {
  for (const id of ["1.1", "1.2"]) {
    for (const question of lessonQuestions(id)) {
      expect(question.code ?? "").not.toMatch(
        /\.__\w+__|\b(?:type|id|int|bool)\s*\(|\bNone\b|\/\/|\*\*|%/,
      );
      expect(question.prompt.es.length).toBeGreaterThan(0);
      expect(question.prompt.en.length).toBeGreaterThan(0);
    }
  }
});

it("does not require exception handling or object introspection in Fundamentals", () => {
  for (const question of learningBank.filter((item) => item.unit === 1)) {
    expect(question.code ?? "").not.toMatch(/\.__\w+__|\b(?:try|except)\b/);
  }
});
