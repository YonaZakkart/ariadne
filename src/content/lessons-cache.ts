import rawLessonsCache from "./lessons-cache.json";
import type { LessonsCacheFile } from "./types";

export const lessonsCache = rawLessonsCache as unknown as LessonsCacheFile;
