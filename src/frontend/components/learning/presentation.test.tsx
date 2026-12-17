import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { LearningResults } from "@/frontend/pages/lesson/results";
import { LearningPath } from "@/frontend/pages/mapa-progreso/path";
import es from "@/i18n/es.json";

vi.mock("@/frontend/components/learning/frame", () => ({
  LearningFrame: ({ children }: { children: ReactNode }) => (
    <main>{children}</main>
  ),
  panel: "",
  field: "",
}));
vi.mock("@/frontend/shared/stores/learning-store", () => ({
  useLearning: () => ({
    name: "Ana",
    started: true,
    history: [],
    viewed: [],
    completed: [],
  }),
}));
function wrap(children: ReactNode) {
  return render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      {children}
    </NextIntlClientProvider>,
  );
}
it("shows only the current unit until upcoming units are requested", () => {
  wrap(<LearningPath />);
  expect(
    screen.getByRole("heading", { name: "Fundamentos de Python" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Python Esencial" }),
  ).not.toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Mostrar siguientes unidades" }),
  );
  expect(
    screen.getByRole("heading", { name: "Python Esencial" }),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Ocultar siguientes unidades" }),
  );
  expect(
    screen.queryByRole("heading", { name: "Python Esencial" }),
  ).not.toBeInTheDocument();
});
it("keeps progress focused on the current lesson", () => {
  wrap(<LearningPath progress />);
  expect(
    screen.getByText("Tu lección actual en tu mapa de aprendizaje"),
  ).toBeInTheDocument();
  expect(screen.getByText("Lección 1.1")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: "Variables, tipos básicos y asignación",
    }),
  ).toBeInTheDocument();
  expect(
    screen.queryByText(/Operadores y expresiones/),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ver lección" })).toHaveAttribute(
    "href",
    "/lecciones/1.1",
  );
});
it("distinguishes weighted score from the number of correct answers", () => {
  wrap(
    <LearningResults
      result={{
        id: "1",
        date: "2026-12-16",
        unit: 1,
        mode: "diagnostic",
        score: 40,
        answers: [
          {
            questionId: "a",
            lessonId: "1.1",
            confidence: "somewhat",
            correct: true,
          },
          {
            questionId: "b",
            lessonId: "1.1",
            confidence: "sure",
            correct: false,
          },
        ],
      }}
    />,
  );
  expect(screen.getByText("40%")).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: "Puntuación ponderada: 40%" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Incorrectas")).toBeInTheDocument();
});
