import { expect, it } from "vitest";
import { sampleQuestions } from "@/shared/domain/learning";
import { learningBank, lessonQuestions } from "./learning-bank";
import { lessonPages } from "./lesson-pages";
import { progression } from "./progression";

it("has the specified curriculum and all units available", () => {
  expect(
    [1, 2, 3, 4].map((u) => progression.filter((l) => l.unit === u).length),
  ).toEqual([10, 10, 11, 10]);
  expect(progression.filter((l) => l.ready).map((l) => l.id)).toEqual(
    progression.map((l) => l.id),
  );
  expect(new Set(progression.map((l) => l.id)).size).toBe(45);
  for (const lesson of progression)
    for (const id of lesson.prerequisites)
      expect(progression.some((l) => l.id === id)).toBe(true);
});
it("gives every ready lesson enough reading pages without a fixed length", () => {
  for (const lesson of progression.filter((l) => l.ready)) {
    expect(lessonPages[lesson.id]?.pages.length).toBeGreaterThanOrEqual(2);
    for (const page of lessonPages[lesson.id]?.pages ?? []) {
      expect(page.title.es).toBeTruthy();
      expect(page.title.en).toBeTruthy();
      expect(page.paragraphs.length).toBeGreaterThan(0);
    }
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
      expect(qs.every((q) => q.unit <= unit)).toBe(true);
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
