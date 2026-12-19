import type {
  Evaluation,
  Language,
  LearningData,
  Lesson,
  Localized,
} from "./learning";

const text = (es: string, en: string): Localized => ({ es, en });
const tests = (data: LearningData) => data.history;
const average = (items: Evaluation[]) =>
  items.length ? items.reduce((sum, e) => sum + e.score, 0) / items.length : 0;
const passedUnit = (data: LearningData, unit: number) =>
  data.history.some(
    (e) => e.mode === "final" && e.unit === unit && e.score >= 70,
  );
export interface Achievement {
  id: string;
  name: Localized;
  description: Localized;
  reached: (lessons: readonly Lesson[], data: LearningData) => boolean;
}
export const achievements: readonly Achievement[] = [
  {
    id: "introduction",
    name: text("Primeros pasos", "First steps"),
    description: text(
      "Completa Introducción y Conceptos o realiza el diagnóstico inicial.",
      "Complete Introduction and Concepts or take the initial diagnostic.",
    ),
    reached: (lessons, d) =>
      !!d.baseline ||
      (lessons.filter((l) => l.unit === 0).length > 0 &&
        lessons
          .filter((l) => l.unit === 0)
          .every((l) => d.completed.includes(l.id))),
  },
  {
    id: "first-lesson",
    name: text("Un concepto a la vez", "One concept at a time"),
    description: text(
      "Completa tu primera lección por tu cuenta.",
      "Complete your first lesson yourself.",
    ),
    reached: (_, d) => d.completed.length >= 1,
  },
  {
    id: "first-test",
    name: text("Sin miedo a probar", "Ready to try"),
    description: text(
      "Termina una prueba de cualquier tipo.",
      "Finish any test.",
    ),
    reached: (_, d) => tests(d).length >= 1,
  },
  {
    id: "first-perfect",
    name: text("¡Lo entendí!", "Got it!"),
    description: text("Obtén 100% en una prueba.", "Score 100% on a test."),
    reached: (_, d) => tests(d).some((e) => e.score === 100),
  },
  {
    id: "three-perfect",
    name: text("Tres de tres", "Three perfect scores"),
    description: text(
      "Completa tres pruebas con 100%, de cualquier unidad.",
      "Complete three tests with 100%, from any unit.",
    ),
    reached: (_, d) => tests(d).filter((e) => e.score === 100).length >= 3,
  },
  {
    id: "checklist",
    name: text("A tu manera", "Make it yours"),
    description: text(
      "Completa el checklist de inicio: nombre, foto y configuración.",
      "Complete the home checklist: name, photo and settings.",
    ),
    reached: (_, d) => !!d.engagement?.checklist,
  },
  {
    id: "ask-yoro",
    name: text("La curiosidad cuenta", "Curiosity counts"),
    description: text(
      "Hazle tu primera pregunta a Yoro.",
      "Ask Yoro your first question.",
    ),
    reached: (_, d) => (d.engagement?.yoroQuestions ?? 0) >= 1,
  },
  {
    id: "invite-two",
    name: text("Mejor en compañía", "Better together"),
    description: text(
      "Comparte Ariadne dos veces para invitar a tus amigos.",
      "Share Ariadne twice to invite your friends.",
    ),
    reached: (_, d) => (d.engagement?.invites ?? 0) >= 2,
  },
  {
    id: "invite-five",
    name: text("Una pequeña comunidad", "A small community"),
    description: text(
      "Comparte Ariadne cinco veces para invitar a tus amigos.",
      "Share Ariadne five times to invite your friends.",
    ),
    reached: (_, d) => (d.engagement?.invites ?? 0) >= 5,
  },
  ...[5, 10, 20, 40].map((count) => ({
    id: `lessons-${count}`,
    name: text(`${count} conceptos conquistados`, `${count} concepts learned`),
    description: text(
      `Completa ${count} lecciones por tu cuenta.`,
      `Complete ${count} lessons yourself.`,
    ),
    reached: (_: readonly Lesson[], d: LearningData) =>
      d.completed.length >= count,
  })),
  {
    id: "tests-ten",
    name: text("Practicar es avanzar", "Practice makes progress"),
    description: text("Termina diez pruebas.", "Finish ten tests."),
    reached: (_, d) => tests(d).length >= 10,
  },
  {
    id: "steady-eighty",
    name: text("Paso firme", "Steady progress"),
    description: text(
      "Mantén un promedio de al menos 80% después de más de diez pruebas.",
      "Maintain at least an 80% average after more than ten tests.",
    ),
    reached: (_, d) => tests(d).length > 10 && average(tests(d)) >= 80,
  },
  ...[1, 2, 3, 4].map((unit) => ({
    id: `unit-${unit}`,
    name: text(`Unidad ${unit} superada`, `Unit ${unit} completed`),
    description: text(`Completa la unidad ${unit}.`, `Complete unit ${unit}.`),
    reached: (lessons: readonly Lesson[], d: LearningData) =>
      passedUnit(d, unit) &&
      !lessons.some((l) => l.unit === unit && d.review?.[l.id]),
  })),
  {
    id: "all-finals-ninety",
    name: text("Dominio de las unidades", "Unit mastery"),
    description: text(
      "Obtén más de 90% en una prueba final de cada una de las cuatro unidades.",
      "Score above 90% on a final test in each of the four units.",
    ),
    reached: (_, d) =>
      [1, 2, 3, 4].every((unit) =>
        d.history.some(
          (e) => e.mode === "final" && e.unit === unit && e.score > 90,
        ),
      ),
  },
  {
    id: "all-lessons",
    name: text("Ni un hilo suelto", "No loose threads"),
    description: text(
      "Completa todas las lecciones por tu cuenta, incluida la introducción.",
      "Complete every lesson yourself, including the introduction.",
    ),
    reached: (lessons, d) =>
      lessons.length > 0 && lessons.every((l) => d.completed.includes(l.id)),
  },
  {
    id: "long-run-ninety",
    name: text("Constancia extraordinaria", "Extraordinary consistency"),
    description: text(
      "Mantén un promedio de al menos 90% después de más de treinta pruebas.",
      "Maintain at least a 90% average after more than thirty tests.",
    ),
    reached: (_, d) => tests(d).length > 30 && average(tests(d)) >= 90,
  },
];

/** Achievements are permanent; subsequent retries cannot take them away. */
export function earnedAchievementIds(
  lessons: readonly Lesson[],
  data: LearningData,
): string[] {
  return achievements
    .filter((a) => !!data.achievements?.[a.id] || a.reached(lessons, data))
    .map((a) => a.id);
}
export function recordAchievements(
  lessons: readonly Lesson[],
  data: LearningData,
  date = new Date().toISOString(),
): LearningData {
  const earned = { ...data.achievements };
  for (const id of earnedAchievementIds(lessons, data)) earned[id] ??= date;
  return { ...data, achievements: earned };
}
export const titleRequirements: Record<string, Localized> = {
  "new-python": text(
    "Completa Introducción y Conceptos o realiza el diagnóstico",
    "Complete Introduction and Concepts or take the diagnostic",
  ),
  enthusiast: text(
    "Completa tres pruebas con 100%",
    "Complete three tests with 100%",
  ),
  companion: text(
    "Comparte Ariadne con dos amigos",
    "Share Ariadne with two friends",
  ),
  "unit-1": text(
    "Completa unidad 1 y el logro ¡Lo entendí!",
    "Complete unit 1 and the Got it! achievement",
  ),
  "unit-2": text(
    "Completa unidad 2 y los logros 10 conceptos conquistados y Tres de tres",
    "Complete unit 2 and the 10 concepts learned and Three perfect scores achievements",
  ),
  "unit-3": text(
    "Completa unidad 3 y consigue 12 logros",
    "Complete unit 3 and earn 12 achievements",
  ),
  "unit-4": text(
    "Completa unidad 4 y los logros Paso firme y 20 conceptos conquistados",
    "Complete unit 4 and the Steady progress and 20 concepts learned achievements",
  ),
  graduate: text(
    "Completa la ruta y promedia al menos 70% en pruebas aprobadas",
    "Complete the route and average at least 70% on passed tests",
  ),
  master: text(
    "Promedia al menos 90% en pruebas aprobadas y consigue todos los logros",
    "Average at least 90% on passed tests and earn every achievement",
  ),
};
export function titleRequirement(id: string, locale: Language) {
  return titleRequirements[id]?.[locale] ?? "";
}
