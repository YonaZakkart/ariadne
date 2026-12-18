import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { beforeEach, expect, it, vi } from "vitest";
import { runPython } from "@/frontend/services/python-runner";
import {
  LEARNING_KEY,
  submitEvaluation,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import es from "@/i18n/es.json";
import { lessonQuestions } from "@/shared/content/learning-bank";
import { startAtFundamentals } from "../../../../tests/learning-fixtures";
import { LearningLesson } from "./lesson";

vi.mock("@/frontend/services/yoro", () => ({
  reviewCode: vi.fn().mockResolvedValue({
    correct: null,
    feedback: "Respaldo",
    source: "static",
    status: "unavailable",
  }),
}));
vi.mock("@/frontend/services/python-runner", () => ({ runPython: vi.fn() }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/lecciones/1.1",
}));
vi.mock("@/frontend/components/learning/frame", () => ({
  LearningFrame: ({ children }: { children: ReactNode }) => (
    <main>{children}</main>
  ),
  panel: "",
  field: "",
}));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => ({ locale: "es", voice: false }),
  clearUserData: vi.fn(),
  setPreferences: vi.fn(),
}));
beforeEach(() => {
  localStorage.clear();
  updateProfile("Preview");
  startAtFundamentals();
});
function view(id: string, quiz = false) {
  return (
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LearningLesson id={id} quiz={quiz} />
    </NextIntlClientProvider>
  );
}
function passFirst() {
  const qs = lessonQuestions("1.1");
  return submitEvaluation(
    qs,
    qs.map((q) => ({
      value: q.answer,
      confidence: "sure" as const,
    })),
    1,
    "lesson",
    "1.1",
  );
}

async function completeLesson(id: string, wrong = false) {
  for (const [index, q] of lessonQuestions(id).entries()) {
    if (q.options)
      fireEvent.click(
        screen.getByRole("radio", {
          name: wrong
            ? q.options.find((option) => option !== q.answer)
            : q.answer,
        }),
      );
    else
      fireEvent.change(
        screen.getByRole("textbox", {
          name: q.kind === "C" ? es.lessonQuiz.editor : es.learning.answer,
        }),
        {
          target: {
            value: wrong
              ? "incorrecta"
              : q.kind === "C"
                ? (q.code ?? "").replaceAll("___", q.answer)
                : q.answer,
          },
        },
      );
    if (q.kind === "C") {
      fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
      await waitFor(() => expect(screen.getByRole("slider")).toBeEnabled());
    }
    fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: es.lessonQuiz.verify }));
    await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
    fireEvent.click(
      screen.getByRole("button", {
        name:
          index === lessonQuestions(id).length - 1
            ? es.learning.finish
            : es.lessonQuiz.continue,
      }),
    );
  }
}

it("blocks a later lesson and sends the reader back to the map", () => {
  render(view("1.2"));
  expect(
    screen.getByRole("heading", { name: es.lessonReader.lockedTitle }),
  ).toBeInTheDocument();
  for (const link of screen.getAllByRole("link", {
    name: es.lessonReader.backToMap,
  }))
    expect(link).toHaveAttribute("href", "/mapa");
});

it("starts a new reading sequence when navigating between lesson slugs", () => {
  expect(passFirst()?.score).toBe(100);
  const { rerender } = render(view("1.1"));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  rerender(view("1.2"));
  expect(
    screen.getByRole("heading", { name: "De los números a las operaciones" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /2: Una cuenta, un resultado/ }),
  ).toBeDisabled();
});

it("repeats a passed lesson test without removing its completion", async () => {
  vi.mocked(runPython).mockResolvedValue({
    stdout: "10\n",
    stderr: "",
    expected: "10\n",
    failed: false,
    meetsTask: true,
  });
  expect(passFirst()?.score).toBe(100);
  const { unmount } = render(view("1.1", true));
  await completeLesson("1.1");
  expect(
    screen.getByRole("img", { name: "Puntuación ponderada: 100%" }),
  ).toBeInTheDocument();
  const result = screen.getByRole("region", { name: "Resultados" });
  expect(within(result).getAllByRole("link")).toHaveLength(2);
  expect(
    within(result).getByRole("link", { name: "Siguiente" }),
  ).toHaveAttribute("href", "/lecciones/1.2");
  expect(
    screen.queryByRole("button", { name: es.lessonReader.repeatTest }),
  ).not.toBeInTheDocument();
  unmount();
  render(view("1.1", true));
  expect(screen.getAllByRole("radio").length).toBeGreaterThan(0);
  const saved = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  expect(saved.completed).toContain("1.1");
  expect(saved.history).toHaveLength(2);
});

it("returns a failed lesson to its reading instead of unlocking the next one", async () => {
  vi.mocked(runPython).mockResolvedValue({
    stdout: "-1\n",
    stderr: "",
    expected: "10\n",
    failed: false,
    meetsTask: true,
  });
  render(view("1.1", true));
  await completeLesson("1.1", true);
  const result = screen.getByRole("region", { name: "Resultados" });
  expect(
    within(result).getByRole("link", { name: "Siguiente" }),
  ).toHaveAttribute("href", "/lecciones/1.1");
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").completed,
  ).toEqual(["0.1", "0.2", "0.3", "0.4"]);
});
it("links to the next ready lesson when the current one is completed", async () => {
  passFirst();
  vi.mocked(runPython).mockResolvedValue({
    stdout: "5\n",
    stderr: "",
    expected: "5\n",
    failed: false,
    meetsTask: true,
  });
  render(view("1.2", true));
  await completeLesson("1.2");
  expect(
    within(screen.getByRole("region", { name: "Resultados" })).getByRole(
      "link",
      { name: "Siguiente" },
    ),
  ).toHaveAttribute("href", "/lecciones/1.3");
});
