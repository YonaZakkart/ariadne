import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { beforeEach, expect, it, vi } from "vitest";
import {
  startFromZero,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import es from "@/i18n/es.json";
import { LearningPath } from "./path";

vi.mock("@/frontend/components/learning/frame", () => ({
  LearningFrame: ({ children }: { children: ReactNode }) => (
    <main>{children}</main>
  ),
  panel: "",
}));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => ({ locale: "es" }),
}));
beforeEach(() => {
  localStorage.clear();
  updateProfile("Preview");
  startFromZero();
});
it("shows the lesson goal instead of the blurb and question counts in progress", () => {
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningPath progress />
    </NextIntlClientProvider>,
  );
  expect(
    screen.getByRole("heading", { name: "Tu objetivo" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      "Crear tu primera variable y entender qué ocurre cuando cambia su valor.",
    ),
  ).toBeInTheDocument();
  expect(screen.getByText("Guardar un valor")).toBeInTheDocument();
  expect(screen.queryByText(es.learning.readFirst)).not.toBeInTheDocument();
  expect(screen.queryByText(/4 ·/)).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: es.learning.read })).toHaveAttribute(
    "href",
    "/lecciones/1.1",
  );
  expect(screen.getByRole("link", { name: es.learning.test })).toHaveAttribute(
    "href",
    "/lecciones/1.1/quiz",
  );
});
it("keeps the objective card out of the map view", () => {
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningPath />
    </NextIntlClientProvider>,
  );
  expect(
    screen.queryByRole("heading", { name: "Tu objetivo" }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: es.learning.map }),
  ).toBeInTheDocument();
});
