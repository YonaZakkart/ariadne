import { z } from "zod";

export const goalTagSchema = z.enum(["data", "web", "automation", "general"]);
export const sessionLevelSchema = z.enum(["beginner", "some", "experienced"]);
export const pathStatusSchema = z.enum([
  "pending",
  "active",
  "done",
  "skipped",
]);
export const diagnosticConfidenceSchema = z.enum([
  "guessing",
  "somewhat",
  "sure",
]);
export const diagnosticDifficultySchema = z.enum(["easy", "medium", "hard"]);

export const sessionResponseSchema = z.object({
  sessionId: z.uuid(),
});

export const goalRequestSchema = z.object({
  goalText: z.string().trim().min(1).max(500),
  locale: z.enum(["es", "en"]).default("es"),
});

export const goalResponseSchema = z.object({
  goalTag: goalTagSchema,
  summary: z.string().min(1),
});

export const diagnosticAnswerSchema = z.object({
  itemId: z.string().min(1),
  value: z.string().min(1),
  confidence: diagnosticConfidenceSchema.default("somewhat"),
});

export const diagnosticRequestSchema = z.object({
  answer: diagnosticAnswerSchema.optional(),
});

export const diagnosticCodeSchema = z.object({
  filename: z.string().min(1),
  language: z.string().optional(),
  source: z.string().min(1),
});

export const diagnosticItemSchema = z.object({
  id: z.string().min(1),
  module: z.string().min(1),
  title: z.string().min(1),
  context: z.string().min(1),
  code: diagnosticCodeSchema,
  options: z
    .array(z.object({ id: z.string().min(1), text: z.string().min(1) }))
    .min(2),
  difficulty: diagnosticDifficultySchema,
});

export const diagnosticProfileSchema = z.object({
  level: sessionLevelSchema,
  correct: z.number().int().min(0),
  total: z.number().int().min(0),
  blindSpots: z.number().int().min(0),
  summary: z.string().min(1),
});

export const diagnosticResponseSchema = z.union([
  z.object({ item: diagnosticItemSchema }),
  z.object({ done: z.literal(true), profile: diagnosticProfileSchema }),
]);

export const pathItemSchema = z.object({
  id: z.uuid(),
  conceptId: z.number().int().positive(),
  position: z.number().int().min(0),
  status: pathStatusSchema,
});

export const pathResponseSchema = z.object({
  items: z.array(pathItemSchema),
  rationale: z.string().min(1),
});

export const pathPatchRequestSchema = z.object({
  itemId: z.uuid(),
  status: pathStatusSchema,
  position: z.number().int().min(0).optional(),
});

export const pathPatchResponseSchema = z.object({
  items: z.array(pathItemSchema),
});

export const apiErrorSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
  }),
});

export const API_ERROR_CODES = {
  SESSION_REQUIRED: "SESSION_REQUIRED",
  INVALID_BODY: "INVALID_BODY",
  GOAL_REQUIRED: "GOAL_REQUIRED",
  ITEM_NOT_FOUND: "ITEM_NOT_FOUND",
  PATH_ITEM_NOT_FOUND: "PATH_ITEM_NOT_FOUND",
  DATABASE_UNAVAILABLE: "DATABASE_UNAVAILABLE",
  INTERNAL: "INTERNAL",
} as const;

export type ApiErrorCode =
  (typeof API_ERROR_CODES)[keyof typeof API_ERROR_CODES];

export type SessionResponse = z.infer<typeof sessionResponseSchema>;
export type GoalRequest = z.infer<typeof goalRequestSchema>;
export type GoalResponse = z.infer<typeof goalResponseSchema>;
export type DiagnosticAnswerInput = z.infer<typeof diagnosticAnswerSchema>;
export type DiagnosticItem = z.infer<typeof diagnosticItemSchema>;
export type DiagnosticProfile = z.infer<typeof diagnosticProfileSchema>;
export type DiagnosticResponse = z.infer<typeof diagnosticResponseSchema>;
export type ApiPathItem = z.infer<typeof pathItemSchema>;
export type PathResponse = z.infer<typeof pathResponseSchema>;
export type PathPatchRequest = z.infer<typeof pathPatchRequestSchema>;
export type PathPatchResponse = z.infer<typeof pathPatchResponseSchema>;
export type ApiErrorBody = z.infer<typeof apiErrorSchema>;
