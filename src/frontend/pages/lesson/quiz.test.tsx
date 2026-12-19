import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import {
  LEARNING_KEY,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import es from "@/i18n/es.json";
import { startAtFundamentals } from "../../../../tests/learning-fixtures";
import { LearningQuiz } from "./quiz";

it("requires confidence, then saves and displays a completed evaluation", () => {
  localStorage.clear();
  updateProfile("Ana");
  // No map yet: this diagnostic defines it and creates the baseline.
  const done = vi.fn();
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningQuiz
        questions={[
          {
            id: "q",
            lessonId: "1.1",
            unit: 1,
            kind: "T",
            prompt: { es: "Elige", en: "Choose" },
            options: ["int", "str"],
            answer: "int",
            explanation: { es: "Entero", en: "Integer" },
          },
        ]}
        unit={1}
        mode="diagnostic"
        onDone={done}
      />
    </NextIntlClientProvider>,
  );
  expect(
    screen.queryByRole("button", { name: "Finalizar" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("radio", { name: "int" }));
  expect(
    screen.queryByRole("button", { name: "Finalizar" }),
  ).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(
    screen.getByRole("region", { name: "Feedback de Ariadne" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Ariadne");
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledOnce();
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").baseline.score,
  ).toBe(100);
});

it("keeps advanced diagnostic blanks symbolic instead of executing code", () => {
  localStorage.clear();
  updateProfile("Ana");
  startAtFundamentals();
  const done = vi.fn();
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningQuiz
        questions={[
          {
            id: "3.10-C",
            lessonId: "3.10",
            unit: 3,
            kind: "C",
            prompt: {
              es: "Completa el decorador",
              en: "Complete the decorator",
            },
            code: "import pytest\n@pytest.___\ndef sample():\n return [1,2]",
            answer: "fixture",
            explanation: {
              es: "fixture prepara datos de prueba.",
              en: "fixture prepares test data.",
            },
          },
        ]}
        unit={3}
        mode="practice"
        onDone={done}
      />
    </NextIntlClientProvider>,
  );
  expect(
    screen.queryByRole("button", { name: "Run Code" }),
  ).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("textbox", { name: "Respuesta" }), {
    target: { value: "fixture" },
  });
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(
    screen.getByRole("region", { name: "Feedback de Ariadne" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledWith(
    expect.objectContaining({ mode: "practice", score: 100 }),
  );
});

it("treats a diagnostic run as practice once the map is defined", () => {
  localStorage.clear();
  updateProfile("Ana");
  startAtFundamentals();
  const done = vi.fn();
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningQuiz
        questions={[
          {
            id: "q",
            lessonId: "1.1",
            unit: 1,
            kind: "T",
            prompt: { es: "Elige", en: "Choose" },
            options: ["int", "str"],
            answer: "int",
            explanation: { es: "Entero", en: "Integer" },
          },
        ]}
        unit={1}
        mode="diagnostic"
        onDone={done}
      />
    </NextIntlClientProvider>,
  );
  fireEvent.click(screen.getByRole("radio", { name: "int" }));
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledWith(
    expect.objectContaining({ mode: "practice", score: 100 }),
  );
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.baseline).toBeUndefined();
  expect(saved.started).toBe(true);
});
