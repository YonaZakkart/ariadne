import { beforeEach, expect, it } from "vitest";
import {
  enterLessonChat,
  LESSON_CHAT_KEY,
  readLessonChat,
  saveLessonChat,
} from "./lesson-chat-storage";

beforeEach(() => localStorage.clear());
it("preserves the current lesson across reopening and drops it on a different lesson", () => {
  enterLessonChat("1.1");
  saveLessonChat({
    lessonId: "1.1",
    messages: [{ role: "assistant", content: "Una variable guarda un valor." }],
    draft: "Mi duda",
  });
  expect(enterLessonChat("1.1").messages).toHaveLength(1);
  expect(readLessonChat("1.1").draft).toBe("Mi duda");
  expect(enterLessonChat("1.2").messages).toEqual([]);
  expect(enterLessonChat("1.1").messages).toEqual([]);
});
it("rejects corrupt state and late replies from a previous lesson", () => {
  localStorage.setItem(LESSON_CHAT_KEY, "broken");
  expect(enterLessonChat("1.1").messages).toEqual([]);
  enterLessonChat("1.2");
  saveLessonChat({
    lessonId: "1.1",
    messages: [{ role: "assistant", content: "Late reply" }],
    draft: "",
  });
  expect(
    JSON.parse(localStorage.getItem(LESSON_CHAT_KEY) ?? "{}").lessonId,
  ).toBe("1.2");
});
