import type { Lesson } from "@/shared/domain/learning";
import catalog from "./progression.json";
export const progression: Lesson[] = catalog;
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
