import type { LessonSlug } from "@/shared/content/diagnostic";

export type LessonState = "completed" | "review" | "available" | "locked";

export interface CurriculumLesson {
  code: string;
  title: string;
  description: string;
  slug: LessonSlug;
  review?: boolean;
}

export interface CurriculumModule {
  code: string;
  title: string;
  lessons: CurriculumLesson[];
}

export const curriculum: CurriculumModule[] = [
  {
    code: "01",
    title: "Básico",
    lessons: [
      {
        code: "01.1",
        title: "Tipos primitivos y modelo de objetos",
        description:
          "Identidad, tipo y valor en tiempo de ejecución con id() e isinstance().",
        slug: "tipos-primitivos",
      },
      {
        code: "01.2",
        title: "Mutabilidad y referencias en memoria en Python",
        description:
          "Aliasing entre variables, listas mutables y tuplas inmutables.",
        slug: "mutabilidad",
        review: true,
      },
      {
        code: "01.3",
        title: "Estructuras nativas, tuplas y contratos hashables",
        description:
          "Tablas hash en dict/set y restricciones de inmutabilidad profunda.",
        slug: "tuplas-hashables",
        review: true,
      },
    ],
  },
  {
    code: "02",
    title: "Intermedio",
    lessons: [
      {
        code: "02.1",
        title: "Comprensiones y evaluación perezosa",
        description:
          "Diferencias de memoria entre list comprehensions y expresiones generadoras.",
        slug: "comprensiones",
      },
      {
        code: "02.2",
        title: "Ámbitos LEGB y cierres léxicos (closures)",
        description:
          "Resolución de nombres en funciones anidadas y captura tardía en bucles.",
        slug: "ambito-legb",
        review: true,
      },
      {
        code: "02.3",
        title: "Decoradores y protocolo de contexto",
        description:
          "Implementación de __enter__/__exit__ y preservación de metadatos con wraps.",
        slug: "decoradores",
      },
    ],
  },
  {
    code: "03",
    title: "Avanzado",
    lessons: [
      {
        code: "03.1",
        title: "Descriptores, __slots__ y metaclases",
        description:
          "Optimización de huella de memoria por instancia y protocolo de acceso.",
        slug: "descriptores",
      },
      {
        code: "03.2",
        title: "Concurrencia con asyncio y el GIL",
        description:
          "Bucle de eventos cooperativo frente a hilos del sistema operativo y procesos.",
        slug: "asyncio-gil",
      },
      {
        code: "03.3",
        title: "Tipado estático con Protocol y TypeVar",
        description:
          "Polimorfismo estructural y verificación estática para sistemas robustos.",
        slug: "tipado-protocol",
      },
    ],
  },
];

export const allLessons = curriculum.flatMap((module) =>
  module.lessons.map((lesson) => ({ ...lesson, module })),
);

export const totalLessons = allLessons.length;

export function completedLessonCodes(completed: readonly string[]): string[] {
  const codes = new Set(completed);
  return allLessons
    .filter((lesson) => codes.has(lesson.code))
    .map((lesson) => lesson.code);
}

export function completedLessonCount(completed: readonly string[]): number {
  return completedLessonCodes(completed).length;
}

export function isModuleCompleted(
  moduleCode: string,
  completed: readonly string[],
): boolean {
  const module = curriculum.find((item) => item.code === moduleCode);
  if (!module) return false;
  const codes = new Set(completed);
  return module.lessons.every((lesson) => codes.has(lesson.code));
}

/**
 * `flagged` holds the lessons a real diagnostic recommended. When present it
 * replaces the static `review` flags and opens those lessons out of order.
 */
export function lessonState(
  code: string,
  completed: readonly string[],
  flagged?: readonly LessonSlug[],
): LessonState {
  const codes = new Set(completed);
  if (codes.has(code)) return "completed";

  const lesson = allLessons.find((item) => item.code === code);
  if (!lesson) return "available";

  const review = flagged
    ? flagged.includes(lesson.slug)
    : lesson.review === true;
  if (flagged && review) return "review";

  const moduleIndex = curriculum.findIndex(
    (module) => module.code === lesson.module.code,
  );
  const module = curriculum[moduleIndex];
  if (!module) return "locked";

  const lessonIndex = module.lessons.findIndex((item) => item.code === code);
  if (lessonIndex < 0) return "locked";

  let unlocked = false;

  if (lessonIndex === 0) {
    const previousModule = curriculum[moduleIndex - 1];
    unlocked =
      moduleIndex === 0 ||
      (previousModule?.lessons.every((item) => codes.has(item.code)) ?? false);
  } else {
    const previousLesson = module.lessons[lessonIndex - 1];
    unlocked = previousLesson !== undefined && codes.has(previousLesson.code);
  }

  if (!unlocked) return "locked";
  return review ? "review" : "available";
}

export function findLessonBySlug(slug: LessonSlug) {
  return allLessons.find((lesson) => lesson.slug === slug);
}

export function moduleProgress(
  module: CurriculumModule,
  completed: readonly string[] = [],
) {
  const codes = new Set(completed);
  return {
    completed: module.lessons.filter((lesson) => codes.has(lesson.code)).length,
    total: module.lessons.length,
  };
}
