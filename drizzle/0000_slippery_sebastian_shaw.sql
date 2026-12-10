CREATE TABLE "attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid NOT NULL,
	"concept_id" integer NOT NULL,
	"exercise_id" text NOT NULL,
	"format" text NOT NULL,
	"answer" text,
	"correct" boolean NOT NULL,
	"hints_used" integer DEFAULT 0 NOT NULL,
	"self_confidence" text NOT NULL,
	"misconception" text,
	"critic" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mastery" (
	"session_id" uuid NOT NULL,
	"concept_id" integer NOT NULL,
	"status" text DEFAULT 'unknown' NOT NULL,
	"correct_count" integer DEFAULT 0 NOT NULL,
	"formats" text[] DEFAULT '{}' NOT NULL,
	"last_confidence" text,
	"unresolved_misconceptions" text[] DEFAULT '{}' NOT NULL,
	"last_evidence_at" timestamp with time zone,
	CONSTRAINT "mastery_session_id_concept_id_pk" PRIMARY KEY("session_id","concept_id")
);
--> statement-breakpoint
CREATE TABLE "path_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid NOT NULL,
	"concept_id" integer NOT NULL,
	"position" integer NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"locale" text DEFAULT 'es' NOT NULL,
	"profile" jsonb,
	"a11y" jsonb,
	"ai_calls" integer DEFAULT 0 NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_session_id_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mastery" ADD CONSTRAINT "mastery_session_id_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "path_items" ADD CONSTRAINT "path_items_session_id_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "attempts_session_created_idx" ON "attempts" USING btree ("session_id","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "path_items_session_position_idx" ON "path_items" USING btree ("session_id","position");