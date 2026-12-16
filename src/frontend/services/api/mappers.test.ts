import { describe, expect, it } from "vitest";
import type { PathItem } from "@/backend/db/schema";
import type { DiagnosticQuestion } from "@/shared/content/diagnostic";

import { toApiPathItem, toDiagnosticItem } from "./mappers";

const question: DiagnosticQuestion = {
  id: "q01",
  module: "Módulo 01",
  title: "¿Qué imprime?",
  context: "Analiza el código.",
  code: { filename: "demo.py", language: "Python 3.12", source: "print(1)" },
  options: [
    { id: "A", text: "1", correct: true },
    { id: "B", text: "2", correct: false },
  ],
  difficulty: "easy",
};

describe("toDiagnosticItem", () => {
  it("does not expose which option is correct", () => {
    const item = toDiagnosticItem(question);

    expect(item.options).toEqual([
      { id: "A", text: "1" },
      { id: "B", text: "2" },
    ]);
    expect(item).not.toHaveProperty("correctOptionId");
  });
});

describe("toApiPathItem", () => {
  it("maps a database row to the contract shape", () => {
    const row: PathItem = {
      id: "22222222-2222-4222-8222-222222222201",
      sessionId: "11111111-1111-4111-8111-111111111111",
      conceptId: 1,
      position: 0,
      status: "active",
    };

    expect(toApiPathItem(row)).toEqual({
      id: row.id,
      conceptId: 1,
      position: 0,
      status: "active",
    });
  });
});
