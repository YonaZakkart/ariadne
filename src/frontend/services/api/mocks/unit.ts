import { conceptById } from "@/shared/content/concepts";
import type {
  AttemptRequest,
  AttemptResponse,
  UnitExercisesResponse,
} from "@/shared/contracts/api-contract";

export function mockUnitExercises(
  conceptId: number,
  locale: "es" | "en",
): UnitExercisesResponse {
  const title = conceptById.get(conceptId)?.title[locale];
  if (!title) throw new Error(`No concept ${conceptId}`);
  const pair = conceptId % 2 === 0;
  return {
    source: "static",
    exerciseA: pair
      ? {
          id: `mock-${conceptId}-a`,
          conceptId,
          format: "mcq",
          prompt:
            locale === "es"
              ? `Elige la tupla de Python al repasar ${title}.`
              : `Choose the Python tuple while reviewing ${title}.`,
          options: ["list", "tuple", "dict", "set"],
        }
      : {
          id: `mock-${conceptId}-a`,
          conceptId,
          format: "predict_output",
          prompt:
            locale === "es"
              ? "¿Qué imprime `print(2 + 2)`?"
              : "What does `print(2 + 2)` print?",
        },
    exerciseB: pair
      ? {
          id: `mock-${conceptId}-b`,
          conceptId,
          format: "code_write",
          prompt:
            locale === "es"
              ? `Escribe un ejemplo breve de Python relacionado con ${title}.`
              : `Write a short Python example related to ${title}.`,
        }
      : {
          id: `mock-${conceptId}-b`,
          conceptId,
          format: "open_explanation",
          prompt:
            locale === "es"
              ? `Explica con tus palabras una idea importante sobre ${title}.`
              : `Explain one important idea about ${title} in your own words.`,
        },
  };
}

export function mockAttempt(
  input: AttemptRequest & { mockLocale?: "es" | "en" },
): AttemptResponse {
  const pair = input.conceptId % 2 === 0;
  const isFirst = input.exerciseId.endsWith("-a");
  const format = pair
    ? isFirst
      ? "mcq"
      : "code_write"
    : isFirst
      ? "predict_output"
      : "open_explanation";
  const normalized = input.answer.trim().toLowerCase();
  const correct =
    (format === "mcq" && normalized === "tuple") ||
    (format === "predict_output" && normalized === "4") ||
    ((format === "open_explanation" || format === "code_write") &&
      normalized.length >= 20);
  const locale = input.mockLocale ?? "es";
  const labels =
    locale === "es"
      ? ["Explica la idea central", "Usa un ejemplo relacionado"]
      : ["Explain the main idea", "Use a relevant example"];
  const feedback = correct
    ? locale === "es"
      ? "Respuesta registrada en modo de prueba."
      : "Answer recorded in test mode."
    : locale === "es"
      ? "Revisa el concepto y vuelve a intentarlo."
      : "Review the concept and try again.";

  return {
    correct,
    feedback,
    criterionScores: labels.map((criterion, index) => ({
      id: `mock-c${index + 1}`,
      criterion,
      met: correct,
    })),
    misconception: correct
      ? null
      : {
          id: "mock-misconception",
          label: locale === "es" ? "Confusión de prueba" : "Test misconception",
        },
    mastery: {
      conceptId: input.conceptId,
      status: "practicing",
      correctCount: correct ? 1 : 0,
      formats: [format],
    },
    next: {
      action: correct ? "advance" : "thread",
      conceptId: correct
        ? input.conceptId + 1
        : Math.max(1, input.conceptId - 1),
      thread: correct
        ? []
        : [input.conceptId, Math.max(1, input.conceptId - 1)],
      message: correct
        ? locale === "es"
          ? "Buen trabajo. Sigue con el siguiente concepto."
          : "Good work. Continue to the next concept."
        : locale === "es"
          ? "Volvamos a un concepto previo para reforzar esta idea."
          : "Let's revisit an earlier concept to reinforce this idea.",
    },
  };
}
