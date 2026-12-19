import type { Language, Lesson } from "@/shared/domain/learning";
import intro from "./intro-progression.json";
import catalog from "./progression.json";
export const progression: Lesson[] = [...intro, ...catalog];
export const unitTitles = {
  es: [
    "Fundamentos de Python",
    "Python Esencial",
    "Python Intermedio",
    "Python Avanzado",
  ],
  en: [
    "Python Fundamentals",
    "Essential Python",
    "Intermediate Python",
    "Advanced Python",
  ],
};

export const introductionTitle = {
  es: "Introducción y Conceptos",
  en: "Introduction and Concepts",
};
export function unitTitle(locale: Language, unit: number) {
  return unit === 0 ? introductionTitle[locale] : unitTitles[locale][unit - 1];
}
