import { expect, it } from "vitest";
import { buildYoroChatPrompt, yoroAnswerSchema } from "./yoro";

it("rejects cut-off prose and unfinished examples before rendering", () => {
  for (const reply of [
    "Cuando declaras una var",
    "Una explicación.\n```python\ndef ejemplo():\n    return",
    "return\n\n@",
  ]) {
    expect(yoroAnswerSchema.safeParse({ topic: "python", reply }).success).toBe(
      false,
    );
  }
  for (const reply of [
    "Una variable guarda un valor.",
    "Ejemplo:\n```python\nprint(5)\n```",
    "Use print(5)",
  ]) {
    expect(yoroAnswerSchema.safeParse({ topic: "python", reply }).success).toBe(
      true,
    );
  }
});
it("allows advanced topics and turns questions about other languages into Python comparisons", () => {
  const prompt = buildYoroChatPrompt({
    lessonId: "1.1",
    page: 0,
    locale: "en",
    plainLanguage: true,
    history: [],
    message: "What is TypeScript?",
  });
  expect(prompt.system).toContain(
    "even when Python is not explicitly mentioned",
  );
  expect(prompt.system).toContain("ANY level");
  expect(prompt.system).toContain("Plain language: true");
});
