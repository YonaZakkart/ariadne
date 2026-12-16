import { beforeEach, describe, expect, it } from "vitest";

import {
  completeLesson,
  readCompletedLessons,
  resetProgress,
  saveCompletedLessons,
} from "./progress-storage";

describe("progress storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetProgress();
  });

  it("starts empty", () => {
    expect(readCompletedLessons()).toEqual([]);
  });

  it("completes lessons without duplicating codes", () => {
    completeLesson("01.1");
    completeLesson("01.1");
    completeLesson("01.2");

    expect(readCompletedLessons()).toEqual(["01.1", "01.2"]);
  });

  it("persists the completed set in localStorage", () => {
    completeLesson("02.1");

    expect(window.localStorage.getItem("ariadne.progress.v1")).toBe(
      JSON.stringify(["02.1"]),
    );
  });

  it("deduplicates codes saved in bulk", () => {
    saveCompletedLessons(["01.1", "01.1", "01.3"]);

    expect(readCompletedLessons()).toEqual(["01.1", "01.3"]);
  });

  it("ignores corrupted storage", () => {
    window.localStorage.setItem("ariadne.progress.v1", "{not json");
    resetProgress();
    window.localStorage.setItem("ariadne.progress.v1", "{not json");

    expect(readCompletedLessons()).toEqual([]);
  });

  it("resets the saved progress", () => {
    completeLesson("03.3");
    resetProgress();

    expect(readCompletedLessons()).toEqual([]);
    expect(window.localStorage.getItem("ariadne.progress.v1")).toBeNull();
  });
});
