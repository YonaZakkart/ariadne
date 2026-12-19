import type { Question } from "@/shared/domain/learning";
import introduction from "./intro-questions.json";
import raw from "./learning-bank.json";
export const learningBank: (Question & { optionsEn?: string[] })[] =
  raw as (Question & { optionsEn?: string[] })[];
export function lessonQuestions(id: string): Question[] {
  if (id.startsWith("0."))
    return introduction.filter((q) => q.lessonId === id) as Question[];
  const questions = learningBank.filter((q) => q.lessonId === id);
  if (id !== "1.1" && id !== "1.2") return questions;
  const extra: Question[] =
    id === "1.1"
      ? [
          {
            id: "1.1-T2",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Cuál de estos valores es texto?",
              en: "Which of these values is text?",
            },
            options: ['"hola"', "12", "False"],
            answer: '"hola"',
            explanation: {
              es: "Las comillas indican que hola es texto.",
              en: "The quotes indicate that hola is text.",
            },
          },
          {
            id: "1.1-T3",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "En puntos = 4, ¿qué nombre guarda el valor 4?",
              en: "In puntos = 4, which name stores the value 4?",
            },
            options: ["puntos", "print", "4"],
            answer: "puntos",
            explanation: {
              es: "puntos es el nombre de la variable.",
              en: "puntos is the variable name.",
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
              es: "¿Qué símbolo multiplica dos números?",
              en: "Which symbol multiplies two numbers?",
            },
            options: ["*", "+", "-"],
            answer: "*",
            explanation: {
              es: "* multiplica dos números.",
              en: "* multiplies two numbers.",
            },
          },
          {
            id: "1.2-T3",
            lessonId: id,
            unit: 1,
            kind: "T",
            prompt: {
              es: "¿Qué símbolo divide dos números?",
              en: "Which symbol divides two numbers?",
            },
            options: ["/", "+", "*"],
            answer: "/",
            explanation: {
              es: "/ divide dos números.",
              en: "/ divides two numbers.",
            },
          },
          {
            id: "1.2-R3",
            lessonId: id,
            unit: 1,
            kind: "R",
            prompt: { es: "¿Qué imprime?", en: "What does this print?" },
            code: "print(2 * 3)",
            answer: "6",
            explanation: {
              es: "2 * 3 da 6.",
              en: "2 * 3 equals 6.",
            },
          },
        ];
  return [...questions, ...extra];
}
