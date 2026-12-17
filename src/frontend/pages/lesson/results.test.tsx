import { render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import en from "@/i18n/en.json";
import es from "@/i18n/es.json";
import {
  type Evaluation,
  type Evidence,
  evaluationScore,
} from "@/shared/domain/learning";
import { LearningResults } from "./results";

const preferences = vi.hoisted(() => ({ locale: "es" as "es" | "en" }));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => preferences,
}));
const groups: [string, [boolean, Evidence["confidence"]][]][] = [
  [
    "1.1",
    [
      [true, "somewhat"],
      [true, "sure"],
    ],
  ],
  [
    "1.2",
    [
      [true, "sure"],
      [true, "sure"],
    ],
  ],
  [
    "1.3",
    [
      [true, "sure"],
      [true, "sure"],
    ],
  ],
  ["1.4", [[true, "sure"]]],
  [
    "1.5",
    [
      [true, "sure"],
      [true, "sure"],
    ],
  ],
  [
    "1.7",
    [
      [false, "sure"],
      [true, "sure"],
    ],
  ],
  [
    "1.8",
    [
      [true, "sure"],
      [true, "sure"],
    ],
  ],
  [
    "1.9",
    [
      [true, "sure"],
      [false, "guessing"],
    ],
  ],
];
function result(answers: Evidence[]): Evaluation {
  return {
    id: "fixture",
    date: "2026-12-17",
    unit: 1,
    mode: "diagnostic",
    answers,
    score: evaluationScore(answers),
  };
}
function view(
  evaluation: Evaluation,
  nextHref?: string,
  messages: typeof es | typeof en = es,
) {
  preferences.locale = messages === en ? "en" : "es";
  return render(
    <NextIntlClientProvider locale="es" messages={messages} timeZone="UTC">
      <LearningResults result={evaluation} nextHref={nextHref} />
    </NextIntlClientProvider>,
  );
}
function fixture() {
  return groups.flatMap(([lessonId, answers]) =>
    answers.map(([correct, confidence], index) => ({
      questionId: `${lessonId}-${index}`,
      lessonId,
      correct,
      confidence,
    })),
  );
}
it("matches the supplied 88% example, topic weights and each question color", () => {
  const answers = fixture();
  expect(answers).toHaveLength(15);
  expect(evaluationScore(answers)).toBe(88);
  view(result(answers));
  expect(
    screen.getByRole("img", { name: "Puntuación ponderada: 88%" }),
  ).toBeInTheDocument();
  expect(screen.getByText("13", { selector: "strong" })).toBeInTheDocument();
  expect(screen.getByText("2", { selector: "strong" })).toBeInTheDocument();
  const loop = screen
    .getByRole("heading", { name: /^1.7 ·/ })
    .closest("article");
  if (!loop) throw new Error("Missing group");
  const functions = screen
    .getByRole("heading", { name: /^1.9 ·/ })
    .closest("article");
  if (!functions) throw new Error("Missing group");
  expect(loop.style.borderLeftColor).toBe("var(--color-orange-300)");
  expect(functions.style.borderLeftColor).toBe("var(--color-orange-300)");
  expect(within(loop).getByText("50% · 1/2")).toBeInTheDocument();
  expect(within(functions).getByText("70% · 1/2")).toBeInTheDocument();
  const wrong = within(loop).getByText("Incorrecta").closest("li");
  expect(wrong).toHaveClass("text-red-400");
  expect(wrong).toHaveTextContent("Muy seguro");
  expect(within(functions).getByText("Incorrecta").closest("li")).toHaveClass(
    "text-red-400",
  );
  expect(screen.getByRole("link", { name: "Ir al mapa" })).toHaveAttribute(
    "href",
    "/mapa",
  );
});
it("orders topics numerically and keeps 80 green and 40 red", () => {
  view(
    result([
      {
        questionId: "ten",
        lessonId: "1.10",
        correct: false,
        confidence: "guessing",
      },
      {
        questionId: "two",
        lessonId: "1.2",
        correct: true,
        confidence: "somewhat",
      },
    ]),
  );
  const headings = screen.getAllByRole("heading", { level: 4 });
  expect(headings[0]).toHaveTextContent("1.2 ·");
  expect(headings[1]).toHaveTextContent("1.10 ·");
  expect(headings[0]?.closest("article")?.style.borderLeftColor).toBe(
    "var(--color-green-300)",
  );
  expect(headings[1]?.closest("article")?.style.borderLeftColor).toBe(
    "var(--color-red-400)",
  );
});
it("offers only the two requested lesson actions", () => {
  const evaluation = {
    ...result(fixture()),
    mode: "lesson" as const,
    lessonId: "1.1",
  };
  view(evaluation, "/lecciones/1.2");
  const card = screen.getByRole("region", { name: "Resultados" });
  expect(within(card).getAllByRole("link")).toHaveLength(2);
  expect(within(card).getByRole("link", { name: "Siguiente" })).toHaveAttribute(
    "href",
    "/lecciones/1.2",
  );
  expect(
    within(card).getByRole("link", { name: "Volver al mapa" }),
  ).toHaveAttribute("href", "/mapa");
  expect(
    screen.queryByRole("button", { name: "Repetir prueba" }),
  ).not.toBeInTheDocument();
});
it("handles an empty evaluation and uses English result copy", () => {
  view(result([]), undefined, en);
  expect(
    screen.getByRole("img", { name: "Weighted score: 0%" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Go to map" })).toHaveAttribute(
    "href",
    "/mapa",
  );
});
