ALTER TABLE "mastery" ADD COLUMN "last_hints_used" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "sessions" ADD COLUMN "diagnostic" jsonb;