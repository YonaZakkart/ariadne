import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  LEARNING_KEY,
  startFromZero,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import en from "@/i18n/en.json";
import es from "@/i18n/es.json";
import { progression } from "@/shared/content/progression";
import { LessonReader } from "./lesson-reader";

vi.mock("@/frontend/services/yoro", () => ({
  askYoro: vi.fn().mockResolvedValue({
    reply: "Una variable guarda un valor.",
    status: "answered",
    source: "groq",
  }),
}));
const navigate = vi.hoisted(() => vi.fn());
const preferences = vi.hoisted(() => ({
  locale: "es" as "es" | "en",
  voice: false,
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: navigate }) }));
vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => preferences,
}));
const lesson = progression.find((item) => item.id === "1.1");
if (!lesson) throw new Error("Expected first lesson");

beforeEach(() => {
  localStorage.clear();
  preferences.locale = "es";
  navigate.mockReset();
  updateProfile("Preview");
  startFromZero();
});
afterEach(() => vi.restoreAllMocks());
function reader() {
  if (!lesson) throw new Error("Expected first lesson");
  return render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <LessonReader lesson={lesson} />
    </NextIntlClientProvider>,
  );
}

it("reveals one page at a time and marks reading only when starting the test", () => {
  reader();
  expect(
    screen.getByRole("heading", { name: "Un nombre para guardar un valor" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByText("puntos = 5", { exact: true }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /2: Leer print sin adivinar/ }),
  ).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(
    screen.getByRole("heading", { name: "Tu primera variable" }),
  ).toHaveFocus();
  expect(screen.getByLabelText("Salida del ejemplo")).toHaveTextContent("5");
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(
    screen.getByRole("heading", { name: "Sigue el valor, paso a paso" }),
  ).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").viewed).toEqual(
    [],
  );
  fireEvent.click(screen.getByRole("button", { name: "Atrás" }));
  expect(
    screen.getByRole("heading", { name: "Tu primera variable" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Realizar prueba" }));
  expect(navigate).toHaveBeenCalledWith("/lecciones/1.1/quiz");
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").viewed,
  ).toContain("1.1");
});

it("keeps the final page and reports a storage failure instead of pretending reading was saved", () => {
  reader();
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("storage blocked");
  });
  act(() =>
    fireEvent.click(screen.getByRole("button", { name: "Realizar prueba" })),
  );
  expect(screen.getByRole("alert")).toBeInTheDocument();
  expect(navigate).not.toHaveBeenCalled();
});

it("renders the lesson sequence in English", () => {
  if (!lesson) throw new Error("Expected first lesson");
  preferences.locale = "en";
  render(
    <NextIntlClientProvider locale="en" messages={en} timeZone="UTC">
      <LessonReader lesson={lesson} />
    </NextIntlClientProvider>,
  );
  expect(
    screen.getByRole("heading", { name: "A name for storing a value" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(
    screen.getByRole("heading", { name: "Your first variable" }),
  ).toHaveFocus();
  expect(screen.getByLabelText("Example output")).toHaveTextContent("5");
});

it("opens the contextual chat and restores focus when closing it", () => {
  reader();
  expect(
    screen.queryByRole("region", { name: "Chat con Yoro" }),
  ).not.toBeInTheDocument();
  expect(screen.queryByText("Tu objetivo")).not.toBeInTheDocument();
  const toggle = screen.getByRole("button", {
    name: "Abrir o cerrar Yoro",
  });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  const panel = screen.getByRole("region", { name: "Chat con Yoro" });
  expect(panel).toHaveAttribute("id", toggle.getAttribute("aria-controls"));
  expect(
    within(panel).getByRole("heading", {
      name: "Un nombre para guardar un valor",
    }),
  ).toHaveFocus();
  expect(screen.getByRole("button", { name: "Enviar" })).toBeDisabled();
  fireEvent.change(screen.getByRole("textbox", { name: "Pregúntale a Yoro" }), {
    target: { value: "¿Qué es un valor?" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(panel).toHaveTextContent("Leer print sin adivinar");
  expect(screen.getByRole("textbox")).toHaveValue("¿Qué es un valor?");
  fireEvent.click(screen.getByRole("button", { name: "Cerrar Yoro" }));
  expect(
    screen.queryByRole("region", { name: "Chat con Yoro" }),
  ).not.toBeInTheDocument();
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();
});

it("fills the contextual suggestion without sending and hides it while typing", async () => {
  reader();
  fireEvent.click(screen.getByRole("button", { name: "Abrir o cerrar Yoro" }));
  const suggestion = "¿Qué diferencia hay entre el nombre y el valor?";
  const input = screen.getByRole("textbox", { name: "Pregúntale a Yoro" });
  expect(screen.queryByRole("button", { name: "B" })).not.toBeInTheDocument();
  expect(
    screen.queryByText("Ver conversación de ejemplo"),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: suggestion }));
  expect(input).toHaveValue(suggestion);
  expect(input).toHaveFocus();
  expect(
    screen.queryByRole("button", { name: suggestion }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("log")).not.toHaveTextContent(suggestion);
  expect(screen.getByRole("button", { name: "Enviar" })).toBeEnabled();
  fireEvent.click(screen.getByRole("button", { name: "Enviar" }));
  expect(screen.getByRole("log")).toHaveTextContent(suggestion);
  expect(
    screen.queryByText(
      "Puedes preguntar sobre la lección, pedir otro ejemplo o repasar un paso.",
    ),
  ).not.toBeInTheDocument();
  expect(input).toHaveValue("");
  expect(screen.getByRole("button", { name: "Enviar" })).toBeDisabled();
  await screen.findByText("Una variable guarda un valor.");
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(
    screen.getByRole("button", {
      name: "¿Puedes explicarme leer print sin adivinar?",
    }),
  ).toBeInTheDocument();
  fireEvent.change(input, { target: { value: "Mi duda" } });
  expect(
    screen.queryByRole("button", {
      name: "¿Puedes explicarme leer print sin adivinar?",
    }),
  ).not.toBeInTheDocument();
});

it("resumes the last reading page and preserves access to all previously reached pages", () => {
  const { unmount } = reader();
  for (let i = 0; i < 3; i++)
    fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  unmount();
  reader();
  expect(
    screen.getByRole("heading", { name: "Sigue el valor, paso a paso" }),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "1: Un nombre para guardar un valor" }),
  );
  expect(
    screen.getByRole("button", { name: "4: Sigue el valor, paso a paso" }),
  ).toBeEnabled();
  expect(
    screen.getByRole("button", { name: "5: Antes y después del cambio" }),
  ).toBeDisabled();
});
