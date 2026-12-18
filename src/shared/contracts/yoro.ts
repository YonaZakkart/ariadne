import { z } from "zod";

const context = {
  lessonId: z
    .string()
    .regex(/^\d+\.\d+$/)
    .max(8),
  locale: z.enum(["es", "en"]),
  plainLanguage: z.boolean().default(false),
};
export const yoroMessageSchema = z
  .object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(2000),
  })
  .strict();
export const yoroChatRequestSchema = z
  .object({
    ...context,
    page: z.number().int().min(0).max(99),
    message: z.string().trim().min(1).max(2000),
    history: z.array(yoroMessageSchema).max(6).default([]),
  })
  .strict();
export const yoroChatResponseSchema = z
  .object({
    reply: z.string().min(1).max(4000),
    source: z.enum(["groq", "gemini", "static"]),
    status: z.enum(["answered", "off_topic", "unavailable", "limit"]),
  })
  .strict();
export const yoroReviewRequestSchema = z
  .object({
    ...context,
    questionId: z.string().min(1).max(32),
    code: z.string().min(1).max(10000),
    guide: z.enum(["Yoro", "Ariadne"]).optional(),
  })
  .strict();
export const yoroReviewResponseSchema = z
  .object({
    // null means no AI verdict; the client must use its local check and curated text.
    correct: z.boolean().nullable(),
    feedback: z.string().min(1).max(2000),
    source: z.enum(["groq", "gemini", "static"]),
    status: z.enum(["reviewed", "unavailable", "limit"]),
  })
  .strict();
export type YoroChatRequest = z.infer<typeof yoroChatRequestSchema>;
export type YoroChatResponse = z.infer<typeof yoroChatResponseSchema>;
export type YoroMessage = z.infer<typeof yoroMessageSchema>;
export type YoroReviewRequest = z.infer<typeof yoroReviewRequestSchema>;
export type YoroReviewResponse = z.infer<typeof yoroReviewResponseSchema>;
