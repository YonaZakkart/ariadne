import { describe, expect, it } from "vitest";

import type {
  AttemptResponse,
  DiagnosticResponse,
  PathPatchResponse,
  PathResponse,
  SessionResponse,
  UnitExercisesResponse,
} from "@/shared/contracts/api-contract";
import { mockFor } from "./index";

describe("mockFor", () => {
  it("returns a session response and an empty delete", () => {
    const session = mockFor<SessionResponse>("/api/session", "POST");
    expect(session.sessionId).toMatch(/^[0-9a-f-]{36}$/);
    expect(mockFor("/api/session", "DELETE")).toBeUndefined();
  });

  it("returns the first diagnostic item without an answer", () => {
    const response = mockFor<DiagnosticResponse>("/api/diagnostic", "POST", {});
    expect(response).toHaveProperty("item");
  });

  it("returns the completed profile with an answer", () => {
    const response = mockFor<DiagnosticResponse>("/api/diagnostic", "POST", {
      answer: { itemId: "q01", value: "B" },
    });
    expect(response).toHaveProperty("done", true);
  });

  it("returns path items for POST and PATCH", () => {
    const path = mockFor<PathResponse>("/api/path", "POST");
    expect(path.items).toHaveLength(3);
    const patched = mockFor<PathPatchResponse>("/api/path", "PATCH", {});
    expect(patched.items).toHaveLength(3);
  });

  it("provides safe unit exercises that cover all four formats", () => {
    const odd = mockFor<UnitExercisesResponse>(
      "/api/unit/1/exercises",
      "POST",
      { locale: "es" },
    );
    const even = mockFor<UnitExercisesResponse>(
      "/api/unit/2/exercises",
      "POST",
      { locale: "en" },
    );

    expect([odd.exerciseA.format, odd.exerciseB.format]).toEqual([
      "predict_output",
      "open_explanation",
    ]);
    expect([even.exerciseA.format, even.exerciseB.format]).toEqual([
      "mcq",
      "code_write",
    ]);
    expect(odd.exerciseA).not.toHaveProperty("correct");
  });

  it("returns a localized mock attempt with criterion details", () => {
    const response = mockFor<AttemptResponse>("/api/attempt", "POST", {
      conceptId: 1,
      exerciseId: "mock-1-a",
      answer: "3",
      selfConfidence: "high",
      mockLocale: "en",
    });

    expect(response.correct).toBe(false);
    expect(response.criterionScores).toHaveLength(2);
    expect(response.next.message).toContain("earlier concept");
  });
});
