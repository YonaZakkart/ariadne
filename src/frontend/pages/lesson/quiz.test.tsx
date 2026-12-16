import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import {
  LEARNING_KEY,
  startFromZero,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import es from "@/i18n/es.json";
import { LearningQuiz } from "./quiz";

it("requires confidence, then saves and displays a completed evaluation", () => {
  localStorage.clear();
  updateProfile("Ana");
  startFromZero();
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
    (screen.getByRole("button", { name: "Finalizar" }) as HTMLButtonElement)
      .disabled,
  ).toBe(true);
  fireEvent.click(screen.getByRole("radio", { name: "int" }));
  expect(
    (screen.getByRole("button", { name: "Finalizar" }) as HTMLButtonElement)
      .disabled,
  ).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Muy seguro" }));
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledOnce();
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").baseline.score,
  ).toBe(100);
});
