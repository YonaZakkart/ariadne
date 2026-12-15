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
  solid: z.number().int().min(0),
  intuitive: z.number().int().min(0),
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

const localeSchema = z.enum(["es", "en"]);

export const contentSourceSchema = z.enum([
  "groq",
  "gemini",
  "cache",
  "static",
]);

export const unitLessonRequestSchema = z.object({
  locale: localeSchema.optional(),
  readingMode: z.boolean().default(false),
  plainLanguage: z.boolean().default(false),
});

export const unitExercisesRequestSchema = z.object({
  locale: localeSchema.optional(),
  readingMode: z.boolean().default(false),
  plainLanguage: z.boolean().default(false),
});

/** What the client sees of an exercise: never the answer key or rubric. */
export const publicExerciseSchema = z.object({
  id: z.string().min(1),
  conceptId: z.number().int().positive(),
  format: z.enum(["predict_output", "mcq", "open_explanation", "code_write"]),
  prompt: z.string().min(1),
  options: z.array(z.string().min(1)).length(4).optional(),
});

export const unitExercisesResponseSchema = z.object({
  exerciseA: publicExerciseSchema,
  exerciseB: publicExerciseSchema,
  source: contentSourceSchema,
});

export const attemptRequestSchema = z.object({
  conceptId: z.number().int().positive(),
  exerciseId: z.string().min(1),
  answer: z.string().trim().min(1).max(2000),
  selfConfidence: z.enum(["high", "low"]),
  hintsUsed: z.number().int().min(0).max(10).default(0),
});

export const masteryStatusSchema = z.enum([
  "unknown",
  "seen",
  "practicing",
  "mastered",
  "shaky",
]);

export const attemptResponseSchema = z.object({
  correct: z.boolean(),
  feedback: z.string().min(1),
  criterionScores: z.array(
    z.object({
      id: z.string().min(1),
      criterion: z.string().min(1),
      met: z.boolean(),
    }),
  ),
  misconception: z
    .object({ id: z.string().min(1), label: z.string().min(1) })
    .nullable(),
  mastery: z.object({
    conceptId: z.number().int().positive(),
    status: masteryStatusSchema,
    correctCount: z.number().int().min(0),
    formats: z.array(publicExerciseSchema.shape.format),
  }),
  next: z.object({
    action: z.enum(["advance", "thread", "repeat", "review"]),
    conceptId: z.number().int().positive().nullable(),
    thread: z.array(z.number().int().positive()),
    message: z.string().min(1),
  }),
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
  CONCEPT_NOT_FOUND: "CONCEPT_NOT_FOUND",
  EXERCISE_NOT_FOUND: "EXERCISE_NOT_FOUND",
  AI_UNAVAILABLE: "AI_UNAVAILABLE",
  AI_LIMIT_REACHED: "AI_LIMIT_REACHED",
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
export type ContentSource = z.infer<typeof contentSourceSchema>;
export type UnitLessonRequest = z.infer<typeof unitLessonRequestSchema>;
export type PublicExercise = z.infer<typeof publicExerciseSchema>;
export type UnitExercisesResponse = z.infer<typeof unitExercisesResponseSchema>;
export type AttemptRequest = z.infer<typeof attemptRequestSchema>;
export type AttemptResponse = z.infer<typeof attemptResponseSchema>;
