import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import type { Exercise } from "@/backend/ai/schemas";

import type {
  ExerciseFormat,
  GoalTag,
  MasteryStatus,
  PathItemStatus,
  SelfConfidence,
  SessionLevel,
} from "@/shared/domain/types";

export type {
  ExerciseFormat,
  GoalTag,
  MasteryStatus,
  PathItemStatus,
  SelfConfidence,
} from "@/shared/domain/types";

/**
 * Only session state lives in Postgres. All pedagogical content (concepts,
 * diagnostic bank, misconception taxonomy, lesson cache) is static JSON in
 * `src/content/` and is never stored here.
 *
 * Status columns are plain text on purpose: a Postgres enum would need a
 * migration for every new value, and the MVP cannot afford that.
 */

export type SessionProfile = {
  goalTag: GoalTag;
  goalText: string;
  level: SessionLevel;
  summary: string;
};

export type A11yPrefs = {
  readingMode: boolean;
  plainLanguage: boolean;
  voice: boolean;
};

export type DiagnosticAnswerRecord = {
  itemId: string;
  value: string;
  confidence: "guessing" | "somewhat" | "sure";
  correct: boolean;
};

export type DiagnosticState = {
  answers: DiagnosticAnswerRecord[];
  startedAt: string;
  completedAt?: string;
};

export type UnitSource = "groq" | "gemini" | "cache";

/**
 * The exercises served for a concept, kept on the server so the answer key and
 * rubric never reach the client. Keyed by concept ID.
 */
export type StoredUnit = {
  exerciseA: Exercise;
  exerciseB: Exercise;
  source: UnitSource;
  createdAt: string;
};

export type StoredUnits = Record<string, StoredUnit>;

export const sessions = pgTable("sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  locale: text("locale").notNull().default("es"),
  profile: jsonb("profile").$type<SessionProfile>(),
  a11y: jsonb("a11y").$type<A11yPrefs>(),
  diagnostic: jsonb("diagnostic").$type<DiagnosticState>(),
  units: jsonb("units").$type<StoredUnits>(),
  aiCalls: integer("ai_calls").notNull().default(0),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
});

export const aiDailyUsage = pgTable("ai_daily_usage", {
  day: text("day").primaryKey(),
  calls: integer("calls").notNull().default(0),
});

export const pathItems = pgTable(
  "path_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => sessions.id, { onDelete: "cascade" }),
    conceptId: integer("concept_id").notNull(),
    position: integer("position").notNull(),
    status: text("status").$type<PathItemStatus>().notNull().default("pending"),
  },
  (table) => [
    index("path_items_session_position_idx").on(
      table.sessionId,
      table.position,
    ),
  ],
);

export const mastery = pgTable(
  "mastery",
  {
    sessionId: uuid("session_id")
      .notNull()
      .references(() => sessions.id, { onDelete: "cascade" }),
    conceptId: integer("concept_id").notNull(),
    status: text("status").$type<MasteryStatus>().notNull().default("unknown"),
    correctCount: integer("correct_count").notNull().default(0),
    formats: text("formats")
      .array()
      .$type<ExerciseFormat[]>()
      .notNull()
      .default([]),
    lastConfidence: text("last_confidence").$type<SelfConfidence>(),
    lastHintsUsed: integer("last_hints_used").notNull().default(0),
    unresolvedMisconceptions: text("unresolved_misconceptions")
      .array()
      .notNull()
      .default([]),
    lastEvidenceAt: timestamp("last_evidence_at", { withTimezone: true }),
  },
  (table) => [primaryKey({ columns: [table.sessionId, table.conceptId] })],
);

export const attempts = pgTable(
  "attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => sessions.id, { onDelete: "cascade" }),
    conceptId: integer("concept_id").notNull(),
    exerciseId: text("exercise_id").notNull(),
    format: text("format").$type<ExerciseFormat>().notNull(),
    answer: text("answer"),
    correct: boolean("correct").notNull(),
    hintsUsed: integer("hints_used").notNull().default(0),
    selfConfidence: text("self_confidence").$type<SelfConfidence>().notNull(),
    misconception: text("misconception"),
    critic: jsonb("critic"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("attempts_session_created_idx").on(
      table.sessionId,
      table.createdAt.desc(),
    ),
  ],
);

export type Session = typeof sessions.$inferSelect;
export type PathItem = typeof pathItems.$inferSelect;
export type Mastery = typeof mastery.$inferSelect;
export type Attempt = typeof attempts.$inferSelect;
