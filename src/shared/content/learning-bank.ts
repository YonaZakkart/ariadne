import type { Question } from "@/shared/domain/learning";
import raw from "./learning-bank.json";
export const learningBank: (Question & { optionsEn?: string[] })[] =
  raw as (Question & { optionsEn?: string[] })[];
export function lessonQuestions(id: string): Question[] {
  const questions = learningBank.filter((q) => q.lessonId === id);
  const extra: Question[] =
    id === "1.1"
      ? [
          {
            id: "1.1-T2",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Qué función consulta el tipo de un objeto?",
              en: "Which function returns an object's type?",
            },
            options: ["type()", "print()", "input()"],
            answer: "type()",
            explanation: {
              es: "type() devuelve el tipo.",
              en: "type() returns the type.",
            },
          },
          {
            id: "1.1-T3",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Qué valor representa la ausencia de resultado?",
              en: "Which value represents the absence of a result?",
            },
            options: ["None", "0", "False"],
            answer: "None",
            explanation: {
              es: "None representa ausencia de valor.",
              en: "None represents the absence of a value.",
            },
          },
          {
            id: "1.1-T4",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Qué operador asigna un valor?",
              en: "Which operator assigns a value?",
            },
            options: ["=", "==", "!="],
            answer: "=",
            explanation: {
              es: "= asigna; == compara.",
              en: "= assigns; == compares.",
            },
          },
        ]
      : [
          {
            id: "1.2-T2",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Qué operador calcula el resto?",
              en: "Which operator calculates a remainder?",
            },
            options: ["%", "/", "**"],
            answer: "%",
            explanation: {
              es: "% es el operador módulo.",
              en: "% is the modulo operator.",
            },
          },
          {
            id: "1.2-T3",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Qué operador calcula una potencia?",
              en: "Which operator calculates a power?",
            },
            options: ["**", "^", "//"],
            answer: "**",
            explanation: {
              es: "** calcula potencias.",
              en: "** calculates powers.",
            },
          },
          {
            id: "1.2-R3",
            lessonId: id,
            unit: 1,
            kind: "R",
            prompt: { es: "¿Qué imprime?", en: "What does this print?" },
            code: "print(7 / 2)",
            answer: "3.5",
            explanation: {
              es: "/ devuelve división flotante.",
              en: "/ returns floating-point division.",
            },
          },
        ];
  return [...questions, ...extra];
}
