import { beforeEach, describe, expect, it } from "vitest";

import {
  demoDiagnosticAnswers,
  type DiagnosticAnswer,
} from "@/content/diagnostic";

import {
  DIAGNOSTIC_STORAGE_KEY,
  readDiagnosticAnswers,
  saveDiagnosticAnswers,
} from "./diagnostic-storage";

describe("diagnostic storage", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("returns null when sessionStorage is empty", () => {
    expect(readDiagnosticAnswers()).toBeNull();
  });

  it("saves and reads valid diagnostic answers", () => {
    const answers: DiagnosticAnswer[] = demoDiagnosticAnswers.slice(0, 2);
    saveDiagnosticAnswers(answers);

    expect(window.sessionStorage.getItem(DIAGNOSTIC_STORAGE_KEY)).toBe(
      JSON.stringify(answers),
    );
    expect(readDiagnosticAnswers()).toEqual(answers);
  });

  it("returns null for malformed JSON", () => {
    window.sessionStorage.setItem(DIAGNOSTIC_STORAGE_KEY, "{not json");

    expect(readDiagnosticAnswers()).toBeNull();
  });

  it("returns null for structurally invalid answers", () => {
    window.sessionStorage.setItem(
      DIAGNOSTIC_STORAGE_KEY,
      JSON.stringify([
        { questionId: "unknown", optionId: "A", confidence: "sure" },
      ]),
    );

    expect(readDiagnosticAnswers()).toBeNull();
  });
});
