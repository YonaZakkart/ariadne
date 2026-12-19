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

it("grounds product answers, varies greetings and localizes the other-language reminder", () => {
  const prompt = buildYoroChatPrompt({
    lessonId: "0.3",
    page: 2,
    locale: "es",
    plainLanguage: true,
    history: [],
    message: "¿Qué puedes hacer?",
  });
  expect(prompt.system).toContain("yoroCapabilities");
  expect(prompt.system).toContain("yoroOrigin");
  expect(prompt.system).toContain("Yonathan Sánchez");
  expect(prompt.system).toContain("https://yonazakkart.github.io/yoro/");
  expect(prompt.system).toContain("Por ahora solo trabajamos con Python");
  expect(prompt.system).toContain("ESPAÑOL");
  expect(prompt.system).toContain("at most 65 words");
  expect(prompt.system).toContain("Reply naturally");
  expect(prompt.prompt).toContain("Una línea por mensaje");
});
