import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  LEARNING_KEY,
  saveLearning,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import es from "@/i18n/es.json";
import { diagnosticPool } from "@/shared/content/diagnostic-exercises";
import { progression } from "@/shared/content/progression";
import {
  EMPTY_LEARNING,
  type Evaluation,
  sampleQuestions,
} from "@/shared/domain/learning";
import { LearningDiagnostic } from "./diagnostic";

vi.mock("@/frontend/services/yoro", () => ({
  reviewCode: vi.fn().mockResolvedValue({
    correct: null,
    feedback: "Static fallback",
    source: "static",
    status: "unavailable",
  }),
}));
vi.mock("@/frontend/components/learning/frame", () => ({
  panel: "",
  LearningFrame: ({ children }: { children: ReactNode }) => (
    <main>{children}</main>
  ),
}));
vi.mock("@/frontend/layout/accessibility-menu", () => ({
  AccessibilityMenu: () => null,
}));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => ({ locale: "es" }),
}));
const pushMock = vi.hoisted(() => vi.fn());
const location = vi.hoisted(() => ({ search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock, replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(location.search),
}));
beforeEach(() => {
  localStorage.clear();
  pushMock.mockClear();
  location.search = "";
  saveLearning(EMPTY_LEARNING);
  updateProfile("Ana");
  vi.spyOn(Math, "random").mockReturnValue(0);
});

it("starts from zero straight to the map without a diagnostic", () => {
  view();
  fireEvent.click(screen.getByRole("button", { name: "Iniciar de 0" }));
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.started).toBe(true);
  expect(saved.baseline).toBeUndefined();
  expect(pushMock).toHaveBeenCalledWith("/mapa");
});
afterEach(() => vi.restoreAllMocks());
function view() {
  return render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningDiagnostic />
    </NextIntlClientProvider>,
  );
}
function evaluation(id: string, score: number, date: string): Evaluation {
  return {
    id,
    score,
    date,
    unit: 1,
    mode: "diagnostic",
    answers: Array.from({ length: 20 }, (_, index) => ({
      questionId: `${id}-${index}`,
      lessonId: "1.1",
      confidence: "sure" as const,
      correct: index < score / 5,
    })),
  };
}
async function completeTest(count = 10, unit = 1, finalOnly = false) {
  const questions = sampleQuestions(
    finalOnly ? diagnosticPool.filter((q) => q.unit === unit) : diagnosticPool,
    unit,
    count,
    () => 0,
  );
  for (const [index, q] of questions.entries()) {
    if (q.options)
      fireEvent.click(screen.getByRole("radio", { name: q.answer }));
    else
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: q.answer },
      });
    fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
    await waitFor(() =>
      expect(
        screen.getByRole("region", { name: "Feedback de Ariadne" }),
      ).toBeInTheDocument(),
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: index === questions.length - 1 ? "Finalizar" : "Continuar",
      }),
    );
  }
}
it("uses the selected unit and difficulty count, and can leave a test without saving", () => {
  view();
  expect(
    screen.getByRole("slider", { name: "Dificultad del test" }),
  ).toHaveValue("1");
  fireEvent.change(screen.getByRole("combobox", { name: "Unidad a evaluar" }), {
    target: { value: "3" },
  });
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
  expect(screen.getByText("Serán 20 preguntas.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Empezar el test" }));
  expect(screen.getByText("Pregunta 1 de 20")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Python Intermedio" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Ponlo en práctica" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Volver" }));
  expect(
    screen.getByRole("dialog", { name: "¿Abandonar prueba?" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Continuar prueba" }));
  expect(screen.getByText("Pregunta 1 de 20")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Volver" }));
  fireEvent.click(screen.getByRole("button", { name: "Salir" }));
  expect(
    screen.getByRole("heading", { name: "Diagnóstico" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("combobox")).toHaveValue("3");
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").history,
  ).toEqual([]);
});
it("opens the exact selected history entry and expands older tests", () => {
  const first = evaluation("first", 80, "2026-12-17T14:00:00Z");
  const second = evaluation("second", 25, "2026-12-16T14:00:00Z");
  const records = [
    first,
    second,
    evaluation("third", 40, "2026-12-15T14:00:00Z"),
    evaluation("fourth", 60, "2026-12-14T14:00:00Z"),
  ];
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    started: true,
    baseline: first,
    history: records,
  });
  view();
  expect(screen.getByText("Último Test")).toBeInTheDocument();
  expect(
    screen.getAllByRole("button", { name: /Ver resultados de/ }),
  ).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", { name: "Ver más" }));
  expect(
    screen.getAllByRole("button", { name: /Ver resultados de/ }),
  ).toHaveLength(4);
  const button = screen.getAllByRole("button", {
    name: /Ver resultados de/,
  })[1];
  if (!button) throw new Error("Missing history");
  fireEvent.click(button);
  expect(screen.getByText("25%")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Volver" }));
  expect(
    screen.getByRole("heading", { name: "Historial de tests" }),
  ).toBeInTheDocument();
});
it("keeps the original symbolic grading and creates a baseline on completion", async () => {
  view();
  fireEvent.change(screen.getByRole("slider"), { target: { value: "0" } });
  fireEvent.click(screen.getByRole("button", { name: "Empezar el test" }));
  await completeTest();
  expect(screen.getByText("100%")).toBeInTheDocument();
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.baseline.mode).toBe("diagnostic");
  expect(saved.baseline.answers).toHaveLength(10);
  expect(saved.baseline.score).toBe(100);
  expect(saved.history).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Volver" }));
  expect(
    within(
      screen.getByText("Último Test").closest("article") ?? document.body,
    ).getByRole("button", { name: /Ver resultados de/ }),
  ).toBeInTheDocument();
});
it("records practice without replacing an existing baseline or lesson completion", async () => {
  const baseline = evaluation("baseline", 60, "2026-12-16T14:00:00Z");
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    started: true,
    baseline,
    history: [baseline],
    completed: ["1.1"],
  });
  view();
  fireEvent.change(screen.getByRole("slider"), { target: { value: "0" } });
  fireEvent.click(screen.getByRole("button", { name: "Empezar el test" }));
  await completeTest(10, 1);
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.baseline.id).toBe("baseline");
  expect(saved.completed).toEqual(["1.1"]);
  expect(saved.history).toHaveLength(2);
  expect(saved.history[1].mode).toBe("practice");
});

it("opens the final directly for the requested unit and records the evaluated result", async () => {
  location.search = "prueba=3";
  const history: Evaluation[] = [1, 2].map((unit) => ({
    id: `final-${unit}`,
    date: "2026-12-17T12:00:00Z",
    unit,
    mode: "final",
    answers: [],
    score: 100,
  }));
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    started: true,
    completed: progression.filter((l) => l.unit <= 3).map((l) => l.id),
    history,
  });
  view();
  expect(screen.getByText("Pregunta 1 de 20")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Python Intermedio" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Empezar el test" }),
  ).not.toBeInTheDocument();
  await completeTest(20, 3, true);
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.history.at(-1)).toMatchObject({
    mode: "final",
    unit: 3,
    score: 100,
  });
  expect(
    saved.history
      .at(-1)
      .answers.every((answer: { lessonId: string }) =>
        answer.lessonId.startsWith("3."),
      ),
  ).toBe(true);
  expect(
    screen.getByText("Siguiente unidad desbloqueada."),
  ).toBeInTheDocument();
});
it("shows actionable feedback for a locked final URL", () => {
  location.search = "prueba=2";
  saveLearning({ ...EMPTY_LEARNING, name: "Ana", started: true });
  view();
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Completa las Lecciones sugeridas antes de avanzar",
  );
  expect(screen.queryByText("Pregunta 1 de 20")).not.toBeInTheDocument();
});
it("creates a fresh map only through the explicit new-diagnostic flow after completion", async () => {
  location.search = "nuevo=1";
  const history: Evaluation[] = [1, 2, 3, 4].map((unit) => ({
    id: `final-${unit}`,
    date: "2026-12-17T12:00:00Z",
    unit,
    mode: "final",
    answers: [],
    score: 100,
  }));
  const activity = [{ date: "2026-12-17", lessonId: "1.1" }];
  saveLearning({
    ...EMPTY_LEARNING,
    name: "Ana",
    started: true,
    completed: progression.map((l) => l.id),
    history,
    activity,
  });
  view();
  fireEvent.change(screen.getByRole("slider"), { target: { value: "0" } });
  fireEvent.click(screen.getByRole("button", { name: "Empezar el test" }));
  await completeTest();
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.baseline.mode).toBe("diagnostic");
  expect(saved.completed).toEqual([]);
  expect(saved.activity).toEqual(activity);
  expect(saved.history).toHaveLength(1);
});
