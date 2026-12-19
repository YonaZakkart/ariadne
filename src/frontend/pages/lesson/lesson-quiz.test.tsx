import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, expect, it, vi } from "vitest";
import { runPython } from "@/frontend/services/python-runner";
import { reviewCode } from "@/frontend/services/yoro";
import {
  LEARNING_KEY,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import en from "@/i18n/en.json";
import es from "@/i18n/es.json";
import { lessonQuestions } from "@/shared/content/learning-bank";
import type { Question } from "@/shared/domain/learning";
import { startAtFundamentals } from "../../../../tests/learning-fixtures";
import { LessonQuiz } from "./lesson-quiz";

vi.mock("@/frontend/services/yoro", () => ({ reviewCode: vi.fn() }));
vi.mock("@/frontend/services/python-runner", () => ({ runPython: vi.fn() }));
const preferences = vi.hoisted(() => ({ locale: "es" as "es" | "en" }));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => preferences,
}));
beforeEach(() => {
  localStorage.clear();
  updateProfile("Preview");
  startAtFundamentals();
  preferences.locale = "es";
  vi.mocked(runPython).mockReset();
  vi.mocked(reviewCode).mockReset().mockResolvedValue({
    correct: null,
    feedback: "Respaldo",
    source: "static",
    status: "unavailable",
  });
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
function codeQuestion() {
  const q = lessonQuestions("1.1").find((q) => q.kind === "C");
  if (!q) throw new Error("Missing code");
  return q;
}
function confidence() {
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
}
it("only offers verification first, then replaces it with feedback and the final action", () => {
  const q = lessonQuestions("1.1")[0];
  if (!q) throw new Error("Missing question");
  const done = vi.fn();
  view([q], done);
  expect(
    screen.queryByRole("button", { name: "Finalizar" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("slider")).toBeDisabled();
  fireEvent.click(
    screen.getByRole("radio", { name: "Muestra 5 en pantalla." }),
  );
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  confidence();
  expect(
    screen.queryByText(es.lessonQuiz.chooseConfidence),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(
    screen.queryByRole("button", { name: "Verificar" }),
  ).not.toBeInTheDocument();
  const feedback = screen.getByRole("region", { name: "Feedback de Yoro" });
  expect(feedback).toHaveFocus();
  expect(screen.getByRole("status")).toHaveTextContent(
    "para mostrarlo necesitas print(puntos)",
  );
  expect(
    screen.getByRole("radio", { name: "Muestra 5 en pantalla." }),
  ).toBeDisabled();
  fireEvent.click(within(feedback).getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledOnce();
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").history[0].answers[0]
      .correct,
  ).toBe(false);
});
it("verifies terminal output and resets the guided steps on the next question", async () => {
  view(lessonQuestions("1.1").filter((q) => q.kind === "R"));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "5\n" } });
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Correcto"),
  );
  fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
  expect(screen.getByRole("textbox")).toHaveValue("");
  expect(screen.getByRole("slider")).toBeDisabled();
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  expect(screen.getByRole("heading")).toHaveFocus();
});
it("allows repeated code runs before confidence and verification, rejecting stale output", async () => {
  const q = codeQuestion();
  view([q]);
  expect(screen.getByText("10", { selector: "code" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Run Code" })).toBeDisabled();
  expect(screen.getByRole("slider")).toBeDisabled();
  vi.mocked(runPython).mockResolvedValueOnce({
    stdout: "",
    stderr: "SyntaxError: invalid syntax",
    expected: "10\n",
    failed: true,
  });
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() =>
    expect(screen.getByRole("log")).toHaveTextContent("SyntaxError"),
  );
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(screen.getByRole("textbox")).toBeEnabled();
  confidence();
  expect(screen.getByRole("button", { name: "Verificar" })).toBeEnabled();
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "puntos = 5 + 5\nprint(puntos)" },
  });
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  expect(screen.getByRole("slider")).toBeDisabled();
  vi.mocked(runPython).mockResolvedValueOnce({
    stdout: "10\n",
    stderr: "",
    expected: "10\n",
    failed: false,
    meetsTask: true,
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("log")).toHaveTextContent("10"));
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(runPython).toHaveBeenCalledTimes(2);
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Correcto"),
  );
  expect(screen.getByRole("textbox")).toBeDisabled();
});
it("resets code and invalidates its run, and only reveals incorrect feedback after verifying", async () => {
  const q = codeQuestion();
  view([q]);
  vi.mocked(runPython).mockResolvedValue({
    stdout: "4\n",
    stderr: "",
    expected: "10\n",
    failed: false,
    meetsTask: true,
  });
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(4)" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("log")).toHaveTextContent("4"));
  fireEvent.click(screen.getByRole("button", { name: "Restablecer código" }));
  expect(screen.getByRole("textbox")).toHaveValue(q.code);
  expect(screen.getByRole("button", { name: "Run Code" })).toBeDisabled();
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(4)" },
  });
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("slider")).toBeEnabled());
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Vamos a repasarlo"),
  );
});
it("retains verified code and the final action when storage fails", async () => {
  vi.mocked(runPython).mockResolvedValue({
    stdout: "10\n",
    stderr: "",
    expected: "10\n",
    failed: false,
    meetsTask: true,
  });
  const done = vi.fn();
  view([codeQuestion()], done);
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(10)" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("slider")).toBeEnabled());
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await screen.findByRole("button", { name: "Finalizar" });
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
it("keeps infrastructure failures editable and unevaluated", async () => {
  vi.mocked(runPython).mockRejectedValue(new Error("loadTimeout"));
  view([codeQuestion()]);
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(10)" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Python no terminó de cargar",
    ),
  );
  expect(screen.getByRole("textbox")).toBeEnabled();
  expect(screen.getByRole("button", { name: "Verificar" })).toBeDisabled();
  expect(
    screen.queryByRole("button", { name: "Finalizar" }),
  ).not.toBeInTheDocument();
});
it("uses deliberate keyboard confidence selection and English feedback", () => {
  const q = lessonQuestions("1.1")[0];
  if (!q) throw new Error("Missing question");
  preferences.locale = "en";
  view([q], vi.fn(), "en");
  fireEvent.click(
    screen.getByRole("radio", { name: "Stores 5 under the name puntos." }),
  );
  const slider = screen.getByRole("slider");
  fireEvent.keyUp(slider, { key: "Tab" });
  expect(screen.getByRole("button", { name: "Verify" })).toBeDisabled();
  fireEvent.keyUp(slider, { key: "End" });
  expect(screen.getByRole("button", { name: "Verify" })).toBeEnabled();
  expect(
    screen.queryByText(en.lessonQuiz.chooseConfidence),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Verify" }));
  expect(screen.getByRole("status")).toHaveTextContent("Correct");
});

it("uses AI intent feedback even when the printed output matches", async () => {
  vi.mocked(reviewCode).mockResolvedValue({
    correct: false,
    feedback: "Imprime el valor de la variable pedida, no un literal.",
    source: "groq",
    status: "reviewed",
  });
  vi.mocked(runPython).mockResolvedValue({
    stdout: "10\n",
    expected: "10\n",
    stderr: "",
    failed: false,
    meetsTask: false,
  });
  view([codeQuestion()]);
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(10)" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("slider")).toBeEnabled());
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("no un literal"),
  );
  expect(screen.getByRole("status")).toHaveTextContent("Vamos a repasarlo");
  expect(reviewCode).toHaveBeenCalledWith(
    expect.objectContaining({ code: "print(10)", questionId: "1.1-C" }),
    expect.any(AbortSignal),
  );
});
it("does not accept matching output alone when AI is unavailable", async () => {
  vi.mocked(reviewCode).mockRejectedValue(new Error("offline"));
  vi.mocked(runPython).mockResolvedValue({
    stdout: "10\n",
    expected: "10\n",
    stderr: "",
    failed: false,
    meetsTask: false,
  });
  view([codeQuestion()]);
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "print(10)" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Run Code" }));
  await waitFor(() => expect(screen.getByRole("slider")).toBeEnabled());
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Vamos a repasarlo"),
  );
});

it("uses an AI-approved formatting variation for both feedback and persisted grading", async () => {
  const done = vi.fn();
  const question: Question = {
    id: "1.1-R0",
    lessonId: "1.1",
    unit: 1,
    kind: "R",
    prompt: { es: "¿Qué imprime?", en: "What does this print?" },
    code: "print(1)\nprint(2)",
    answer: "1\n2",
    explanation: {
      es: "Cada print usa una línea.",
      en: "Each print uses a line.",
    },
  };
  vi.mocked(reviewCode).mockResolvedValue({
    correct: true,
    feedback: "Los valores son correctos. Separa 1 y 2 con un salto de línea.",
    source: "groq",
    status: "reviewed",
  });
  view([question], done);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "1 2" } });
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(screen.getByRole("textbox")).toBeDisabled();
  expect(screen.getByRole("slider")).toBeDisabled();
  await screen.findByText(/Separa 1 y 2 con un salto de línea/);
  expect(
    screen.getByText("1\n2", {
      selector: "code",
      exact: true,
      normalizer: (text) => text,
    }),
  ).toBeInTheDocument();
  expect(reviewCode).toHaveBeenCalledWith(
    expect.objectContaining({
      guide: "Yoro",
      code: "1 2",
      questionId: "1.1-R0",
    }),
    expect.any(AbortSignal),
  );
  fireEvent.click(screen.getByRole("button", { name: "Finalizar" }));
  expect(done).toHaveBeenCalledWith(
    expect.objectContaining({
      score: 100,
      answers: [expect.objectContaining({ correct: true })],
    }),
  );
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").history[0].score,
  ).toBe(100);
});
it("keeps the canonical local output check available when AI fails", async () => {
  vi.mocked(reviewCode).mockRejectedValue(new Error("offline"));
  view([lessonQuestions("1.1").find((q) => q.kind === "R") as Question]);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "99" } });
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Vamos a repasarlo"),
  );
  expect(screen.getByText(es.lessonQuiz.expectedOutput)).toBeInTheDocument();
});
it("does not spend an AI call on multiple choice", () => {
  view([lessonQuestions("1.1")[0] as Question]);
  fireEvent.click(
    screen.getByRole("radio", { name: "Guarda 5 con el nombre puntos." }),
  );
  confidence();
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  expect(screen.getByRole("status")).toHaveTextContent("Correcto");
  expect(reviewCode).not.toHaveBeenCalled();
});

it("resumes selected answers, confidence, feedback and the question index across remounts", () => {
  const questions = lessonQuestions("1.1")
    .filter((q) => q.options)
    .slice(0, 2);
  const done = vi.fn();
  const first = questions[0];
  if (!first) throw new Error("Missing question");
  const original = view(questions, done);
  fireEvent.click(screen.getByRole("radio", { name: first.answer }));
  confidence();
  original.unmount();
  const restored = view(questions, done);
  expect(screen.getByRole("radio", { name: first.answer })).toBeChecked();
  expect(screen.getByRole("slider")).toHaveValue("2");
  fireEvent.click(screen.getByRole("button", { name: "Verificar" }));
  restored.unmount();
  const verified = view(questions, done);
  expect(
    screen.getByRole("region", { name: "Feedback de Yoro" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
  verified.unmount();
  view(questions, done);
  expect(screen.getByText("Pregunta 2 de 2")).toBeInTheDocument();
  expect(screen.getByRole("slider")).toBeDisabled();
});
