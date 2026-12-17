import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, expect, it, vi } from "vitest";
import { runPython } from "@/frontend/services/python-runner";
import {
  LEARNING_KEY,
  startFromZero,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import en from "@/i18n/en.json";
import es from "@/i18n/es.json";
import { lessonQuestions } from "@/shared/content/learning-bank";
import type { Question } from "@/shared/domain/learning";
import { LessonQuiz } from "./lesson-quiz";

vi.mock("@/frontend/services/python-runner", () => ({ runPython: vi.fn() }));
const preferences = vi.hoisted(() => ({ locale: "es" as "es" | "en" }));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => preferences,
}));
beforeEach(() => {
  localStorage.clear();
  updateProfile("Preview");
  startFromZero();
  preferences.locale = "es";
  vi.mocked(runPython).mockReset();
});
function view(questions: Question[], done = vi.fn(), locale = "es") {
  return render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === "es" ? es : en}
      timeZone="UTC"
    >
      <LessonQuiz questions={questions} unit={1} lessonId="1.1" onDone={done} />
    </NextIntlClientProvider>,
  );
}
function confidence() {
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
}
it("requires verification, freezes the wrong choice and displays option-specific feedback", () => {
  const q = lessonQuestions("1.1")[0];
  if (!q) throw new Error("Missing question");
  const done = vi.fn();
  view([q], done);
  fireEvent.click(
    screen.getByRole("radio", { name: "Muestra 5 en pantalla." }),
  );
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  confidence();
  expect(screen.getByRole("button", { name: "Finalizar" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(screen.getByRole("status")).toHaveTextContent(
    "para mostrarlo necesitas print(puntos)",
  );
  expect(
    screen.getByRole("radio", { name: "Muestra 5 en pantalla." }),
  ).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledOnce();
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").history[0].answers[0]
      .correct,
  ).toBe(false);
});
it("verifies typed terminal output and advances with clean state", () => {
  const qs = lessonQuestions("1.1").filter((q) => q.kind === "R");
  view(qs);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "5\n" } });
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(screen.getByRole("status")).toHaveTextContent("Correcto");
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(screen.getByRole("textbox")).toHaveValue("");
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  expect(screen.getByRole("heading")).toHaveFocus();
});
it("runs full edited code, shows real errors and the expected output", async () => {
  const q = lessonQuestions("1.1").find((q) => q.kind === "C");
  if (!q) throw new Error("Missing code");
  vi.mocked(runPython).mockResolvedValue({
    stdout: "",
    stderr: "SyntaxError: invalid syntax",
    expected: "10\n",
    failed: true,
  });
  view([q]);
  confidence();
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Restablecer código" }));
  expect(screen.getByRole("textbox")).toHaveValue(q.code);
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
  expect(runPython).toHaveBeenCalledWith(
    "print(",
    "puntos = 10\nprint(puntos)",
    expect.any(AbortSignal),
  );
  expect(screen.getByRole("log")).toHaveTextContent("SyntaxError");
  expect(screen.getByText("Salida esperada:")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Finalizar" })).toBeEnabled();
});
it("accepts equivalent code by its actual output and retains a retry after storage fails", async () => {
  const q = lessonQuestions("1.1").find((q) => q.kind === "C");
  if (!q) throw new Error("Missing code");
  vi.mocked(runPython).mockResolvedValue({
    stdout: "10\n",
    stderr: "",
    expected: "10\n",
    failed: false,
  });
  const done = vi.fn();
  view([q], done);
  confidence();
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "puntos = 5 + 5\nprint(puntos)" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Correcto"),
  );
  const fail = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(screen.getByRole("alert")).toBeInTheDocument();
  expect(done).not.toHaveBeenCalled();
  fail.mockRestore();
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledOnce();
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").history[0].score,
  ).toBe(100);
});
it("keeps infrastructure failure editable and unevaluated", async () => {
  const q = lessonQuestions("1.1").find((q) => q.kind === "C");
  if (!q) throw new Error("Missing code");
  vi.mocked(runPython).mockRejectedValue(new Error("loadTimeout"));
  view([q]);
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Python no terminó de cargar",
    ),
  );
  expect(screen.getByRole("textbox")).toBeEnabled();
  expect(screen.getByRole("button", { name: "Finalizar" })).toBeDisabled();
});
it("renders an English question and feedback", () => {
  const q = lessonQuestions("1.1")[0];
  if (!q) throw new Error("Missing question");
  preferences.locale = "en";
  view([q], vi.fn(), "en");
  fireEvent.click(
    screen.getByRole("radio", { name: "Stores 5 under the name puntos." }),
  );
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verify" }));
  expect(screen.getByRole("status")).toHaveTextContent("Correct");
});
