import { describe, expect, it } from "vitest";

import {
  gradeDeterministic,
  gradeMcq,
  gradePredictOutput,
  normalizePredictOutput,
} from "./grade";

describe("gradeMcq", () => {
  it("compares the chosen option exactly", () => {
    expect(gradeMcq("B", "B")).toBe(true);
    expect(gradeMcq(" A ", "A")).toBe(true);
    expect(gradeMcq("A", "B")).toBe(false);
  });

  it("treats an empty answer as incorrect", () => {
    expect(gradeMcq("", "A")).toBe(false);
    expect(gradeMcq("   ", "A")).toBe(false);
  });
});

describe("gradePredictOutput", () => {
  it("normalises spaces, line breaks and outer quotes", () => {
    expect(normalizePredictOutput("  hello   world  ")).toBe("hello world");
    expect(normalizePredictOutput("line1\nline2")).toBe("line1 line2");
    expect(normalizePredictOutput('"4"')).toBe("4");
    expect(normalizePredictOutput("'ariadne'")).toBe("ariadne");
  });

  it("accepts equivalent output and rejects different output", () => {
    expect(gradePredictOutput(" 4 ", "4")).toBe(true);
    expect(gradePredictOutput('"4"', "4")).toBe(true);
    expect(gradePredictOutput("5", "4")).toBe(false);
  });

  it("treats an empty answer as incorrect", () => {
    expect(gradePredictOutput("", "")).toBe(false);
    expect(gradePredictOutput("   ", "4")).toBe(false);
  });
});

describe("gradeDeterministic", () => {
  it("routes each format to its grader", () => {
    expect(gradeDeterministic("mcq", "B", "B")).toBe(true);
    expect(gradeDeterministic("predict_output", " 4 ", "4")).toBe(true);
    expect(gradeDeterministic("predict_output", "5", "4")).toBe(false);
  });
});
