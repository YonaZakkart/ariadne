"use client";

import { z } from "zod";

export const STUDY_PREFIX = "ariadne.study.v1.";
export function readStudy<T>(key: string, schema: z.ZodType<T>): T | undefined {
  try {
    const raw = localStorage.getItem(STUDY_PREFIX + key);
    const result = schema.safeParse(raw ? JSON.parse(raw) : undefined);
    return result.success ? result.data : undefined;
  } catch {
    return undefined;
  }
}
export function writeStudy(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(STUDY_PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
export function clearStudy(key: string) {
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const item = localStorage.key(i);
      if (
        (!key && item?.startsWith(STUDY_PREFIX)) ||
        item === STUDY_PREFIX + key ||
        item?.startsWith(`${STUDY_PREFIX}${key}.`)
      )
        localStorage.removeItem(item);
    }
  } catch {
    /* Reading and testing remain available when storage is blocked. */
  }
}
export function clearAllStudy() {
  clearStudy("");
}

export const answersSchema = z.array(
  z.object({
    value: z.string(),
    confidence: z.enum(["sure", "somewhat", "guessing"]),
  }),
);
