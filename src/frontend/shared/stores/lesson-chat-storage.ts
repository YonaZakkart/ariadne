import { z } from "zod";
import { yoroMessageSchema } from "@/shared/contracts/yoro";

export const LESSON_CHAT_KEY = "ariadne.lesson-chat.v1";
const schema = z.object({
  lessonId: z.string(),
  messages: z
    .array(yoroMessageSchema.extend({ content: z.string().max(4000) }))
    .max(20),
  draft: z.string().max(2000),
});
export function readLessonChat(lessonId: string) {
  try {
    const parsed = schema.safeParse(
      JSON.parse(localStorage.getItem(LESSON_CHAT_KEY) ?? "null"),
    );
    if (parsed.success && parsed.data.lessonId === lessonId) return parsed.data;
  } catch {
    /* The chat remains usable without persistence. */
  }
  return { lessonId, messages: [], draft: "" };
}
export function enterLessonChat(lessonId: string) {
  const saved = readLessonChat(lessonId);
  try {
    localStorage.setItem(LESSON_CHAT_KEY, JSON.stringify(saved));
  } catch {
    /* Storage is optional. */
  }
  return saved;
}
export function saveLessonChat(data: z.infer<typeof schema>) {
  try {
    // A late response from the previous lesson cannot replace the new chat.
    const current = JSON.parse(localStorage.getItem(LESSON_CHAT_KEY) ?? "null");
    if (current?.lessonId && current.lessonId !== data.lessonId) return;
    localStorage.setItem(LESSON_CHAT_KEY, JSON.stringify(schema.parse(data)));
  } catch {
    /* Keep conversation in memory if storage is unavailable. */
  }
}
