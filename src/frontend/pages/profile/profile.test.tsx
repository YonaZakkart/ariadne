import { fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { beforeEach, expect, it, vi } from "vitest";
import {
  LEARNING_KEY,
  saveLearning,
} from "@/frontend/shared/stores/learning-store";
import es from "@/i18n/es.json";
import { EMPTY_LEARNING, learningTitles } from "@/shared/domain/learning";
import { LearningProfile } from "./profile";

vi.mock("@/frontend/components/learning/frame", () => ({
  LearningFrame: ({ children }: { children: ReactNode }) => (
    <main>{children}</main>
  ),
  panel: "",
  field: "",
}));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => ({ locale: "es" }),
}));
beforeEach(() => {
  localStorage.clear();
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    earnedTitles: ["unit-1", "unit-2"],
  });
});
function edit() {
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningProfile />
    </NextIntlClientProvider>,
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Personaliza tu perfil" }),
  );
  return within(screen.getByRole("group", { name: "Seleccionar título" }));
}
it("shows nine title buttons and explains locked ranks without a dropdown", () => {
  const ranks = edit();
  expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  expect(ranks.getAllByRole("button")).toHaveLength(9);
  expect(
    ranks.getByRole("button", { name: "Principiante en Python" }),
  ).toBeEnabled();
  expect(
    ranks.getByRole("button", {
      name: "Completa unidad 3 y consigue 12 logros",
    }),
  ).toBeDisabled();
  expect(ranks.getByRole("button", { name: /al menos 90%/ })).toBeDisabled();
});
it("previews exactly one selected rank, saves it and supports deselection", () => {
  const ranks = edit();
  fireEvent.click(
    ranks.getByRole("button", { name: "Principiante en Python" }),
  );
  fireEvent.click(ranks.getByRole("button", { name: "Explorador de Python" }));
  expect(ranks.getAllByRole("button", { pressed: true })).toHaveLength(1);
  expect(
    ranks.getByRole("button", { name: "Explorador de Python" }),
  ).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
  expect(JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").title).toBe(
    "unit-2",
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Personaliza tu perfil" }),
  );
  const reopened = within(
    screen.getByRole("group", { name: "Seleccionar título" }),
  );
  fireEvent.click(
    reopened.getByRole("button", { name: "Explorador de Python" }),
  );
  expect(reopened.queryAllByRole("button", { pressed: true })).toHaveLength(0);
  fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
  expect(JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").title).toBe("");
});
it("cancels a rank preview without changing the saved profile", () => {
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    title: "unit-1",
    earnedTitles: learningTitles.map((title) => title.id),
  });
  const ranks = edit();
  fireEvent.click(ranks.getByRole("button", { name: "Maestro de Python" }));
  fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
  expect(JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").title).toBe(
    "unit-1",
  );
  expect(screen.queryByText("Maestro de Python")).not.toBeInTheDocument();
  expect(screen.getByText("Principiante en Python")).toBeInTheDocument();
});

it("displays earned introductory titles without applying a rank theme or counting diagnosed topics as manual completions", () => {
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    started: true,
    baseline: {
      id: "diagnostic",
      date: "2026-12-18",
      unit: 2,
      mode: "diagnostic",
      score: 100,
      answers: [],
    },
    completed: ["1.1"],
  });
  const ranks = edit();
  const plain = ranks.getByRole("button", { name: "Nuevo en Python" });
  expect(plain).toBeEnabled();
  const form = screen.getByRole("button", { name: "Guardar" }).closest("form");
  const originalClass = form?.className;
  fireEvent.click(plain);
  expect(form?.className).toBe(originalClass);
  fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
  expect(screen.getByText("Nuevo en Python")).toBeInTheDocument();
  expect(
    screen.getByText("Lecciones completadas").previousElementSibling,
  ).toHaveTextContent(/^1$/);
});
