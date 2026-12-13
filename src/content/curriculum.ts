import type { LessonSlug } from "@/content/diagnostic";

export type LessonStatus = "completed" | "review" | "locked";

export interface CurriculumLesson {
  code: string;
  title: string;
  description: string;
  status: LessonStatus;
  slug?: LessonSlug;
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
        status: "completed",
      },
      {
        code: "01.2",
        title: "Mutabilidad y referencias en memoria en Python",
        description:
          "Aliasing entre variables, listas mutables y tuplas inmutables.",
        status: "review",
        slug: "mutabilidad",
      },
      {
        code: "01.3",
        title: "Estructuras nativas, tuplas y contratos hashables",
        description:
          "Tablas hash en dict/set y restricciones de inmutabilidad profunda.",
        status: "review",
        slug: "tuplas-hashables",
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
        status: "completed",
      },
      {
        code: "02.2",
        title: "Ámbitos LEGB y cierres léxicos (closures)",
        description:
          "Resolución de nombres en funciones anidadas y captura tardía en bucles.",
        status: "review",
        slug: "ambito-legb",
      },
      {
        code: "02.3",
        title: "Decoradores y protocolo de contexto",
        description:
          "Implementación de __enter__/__exit__ y preservación de metadatos con wraps.",
        status: "locked",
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
        status: "locked",
      },
      {
        code: "03.2",
        title: "Concurrencia con asyncio y el GIL",
        description:
          "Bucle de eventos cooperativo frente a hilos del sistema operativo y procesos.",
        status: "locked",
      },
      {
        code: "03.3",
        title: "Tipado estático con Protocol y TypeVar",
        description:
          "Polimorfismo estructural y verificación estática para sistemas robustos.",
        status: "locked",
      },
    ],
  },
];

export const allLessons = curriculum.flatMap((module) =>
  module.lessons.map((lesson) => ({ ...lesson, module })),
);

export const totalLessons = allLessons.length;
export const completedLessons = allLessons.filter(
  (lesson) => lesson.status === "completed",
).length;

export function findLessonBySlug(slug: LessonSlug) {
  return allLessons.find((lesson) => lesson.slug === slug);
}

export function moduleProgress(module: CurriculumModule) {
  return {
    completed: module.lessons.filter((lesson) => lesson.status === "completed")
      .length,
    total: module.lessons.length,
  };
}
