import rawLessonsCache from "./lessons-cache.json";
import type { CachedUnit, LessonsCacheFile } from "./types";

export const lessonsCache = rawLessonsCache as unknown as LessonsCacheFile;

export function findCachedUnit(
  conceptId: number,
  locale: "es" | "en",
): CachedUnit | undefined {
  return lessonsCache.entries.find(
    (entry) => entry.conceptId === conceptId && entry.locale === locale,
  );
}
