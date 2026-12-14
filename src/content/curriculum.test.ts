import { describe, expect, it } from "vitest";

import {
  allLessons,
  completedLessonCount,
  curriculum,
  findLessonBySlug,
  lessonState,
  moduleProgress,
  totalLessons,
} from "./curriculum";

describe("curriculum", () => {
  it("contains nine lessons grouped in three modules", () => {
    expect(totalLessons).toBe(9);
    expect(curriculum).toHaveLength(3);
    expect(allLessons.map((lesson) => lesson.code)).toEqual([
      "01.1",
      "01.2",
      "01.3",
      "02.1",
      "02.2",
      "02.3",
      "03.1",
      "03.2",
      "03.3",
    ]);
  });

  it("starts with only the first lesson available", () => {
    expect(lessonState("01.1", [])).toBe("available");
    expect(lessonState("01.2", [])).toBe("locked");
    expect(lessonState("01.3", [])).toBe("locked");
    expect(lessonState("02.1", [])).toBe("locked");
    expect(lessonState("03.1", [])).toBe("locked");
  });

  it("unlocks lessons sequentially and marks completed ones", () => {
    expect(lessonState("01.1", ["01.1"])).toBe("completed");
    expect(lessonState("01.2", ["01.1"])).toBe("review");

    expect(lessonState("02.1", ["01.1", "01.2"])).toBe("locked");
    expect(lessonState("02.1", ["01.1", "01.2", "01.3"])).toBe("available");
    expect(lessonState("02.2", ["01.1", "01.2", "01.3", "02.1"])).toBe(
      "review",
    );
  });

  it("opens the lessons flagged by a real diagnostic as review", () => {
    const flagged = ["mutabilidad", "comprensiones"] as const;
    expect(lessonState("01.2", [], flagged)).toBe("review");
    expect(lessonState("02.1", [], flagged)).toBe("review");
    expect(lessonState("01.3", [], flagged)).toBe("locked");
    expect(lessonState("01.3", ["01.1", "01.2"], flagged)).toBe("available");
    expect(lessonState("01.2", ["01.2"], flagged)).toBe("completed");
  });

  it("ignores unknown codes and counts unique lessons", () => {
    expect(completedLessonCount(["01.1", "01.1", "99.9"])).toBe(1);
    expect(completedLessonCount([])).toBe(0);
  });

  it("reports module progress against the completed set", () => {
    const module = curriculum[0];
    if (!module) throw new Error("Expected a first module");

    expect(moduleProgress(module, [])).toEqual({ completed: 0, total: 3 });
    expect(moduleProgress(module, ["01.1", "01.2"])).toEqual({
      completed: 2,
      total: 3,
    });
  });

  it("resolves every lesson by slug", () => {
    for (const lesson of allLessons) {
      expect(findLessonBySlug(lesson.slug)?.code).toBe(lesson.code);
    }
  });
});
