CREATE TYPE "ai_kind" AS ENUM('extract_jd', 'match', 'cover_letter', 'follow_up_email');--> statement-breakpoint
CREATE TYPE "ai_status" AS ENUM('pending', 'succeeded', 'failed');--> statement-breakpoint
CREATE TYPE "application_status" AS ENUM('saved', 'applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn');--> statement-breakpoint
CREATE TYPE "event_type" AS ENUM('created', 'status_changed', 'note', 'interview', 'reminder_sent');--> statement-breakpoint
CREATE TYPE "work_mode" AS ENUM('onsite', 'hybrid', 'remote');--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL UNIQUE,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ai_run" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" text NOT NULL,
	"application_id" uuid,
	"resume_id" uuid,
	"kind" "ai_kind" NOT NULL,
	"status" "ai_status" DEFAULT 'pending'::"ai_status" NOT NULL,
	"input_hash" text NOT NULL,
	"model" text NOT NULL,
	"prompt_version" text NOT NULL,
	"output" jsonb,
	"input_tokens" integer,
	"output_tokens" integer,
	"error" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"finished_at" timestamp with time zone,
	CONSTRAINT "ai_run_refs_chk" CHECK ("kind" = 'extract_jd' or "application_id" is not null),
	CONSTRAINT "ai_run_resume_chk" CHECK ("kind" not in ('match', 'cover_letter') or "resume_id" is not null),
	CONSTRAINT "ai_run_output_chk" CHECK ("status" <> 'succeeded' or "output" is not null)
);
--> statement-breakpoint
CREATE TABLE "ai_usage" (
	"user_id" text,
	"day" date,
	"count" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "ai_usage_pkey" PRIMARY KEY("user_id","day")
);
--> statement-breakpoint
CREATE TABLE "application" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" text NOT NULL,
	"company" text NOT NULL,
	"role" text NOT NULL,
	"job_url" text,
	"jd_text" text,
	"location" text,
	"work_mode" "work_mode",
	"salary_min" integer,
	"salary_max" integer,
	"currency" text,
	"status" "application_status" DEFAULT 'saved'::"application_status" NOT NULL,
	"position" double precision NOT NULL,
	"applied_at" timestamp with time zone,
	"next_action_at" timestamp with time zone,
	"reminder_sent_at" timestamp with time zone,
	"archived_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "application_id_user_uq" UNIQUE("id","user_id"),
	CONSTRAINT "application_salary_chk" CHECK ("salary_min" <= "salary_max"),
	CONSTRAINT "application_jd_length_chk" CHECK (char_length("jd_text") <= 30000)
);
--> statement-breakpoint
CREATE TABLE "application_event" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"application_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"type" "event_type" NOT NULL,
	"from_status" "application_status",
	"to_status" "application_status",
	"note" text,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "event_to_status_chk" CHECK ("type" not in ('created', 'status_changed') or "to_status" is not null)
);
--> statement-breakpoint
CREATE TABLE "resume" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" text NOT NULL,
	"name" text NOT NULL,
	"content_text" text NOT NULL,
	"is_default" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "resume_id_user_uq" UNIQUE("id","user_id"),
	CONSTRAINT "resume_length_chk" CHECK (char_length("content_text") <= 50000)
);
--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" ("user_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" ("identifier");--> statement-breakpoint
CREATE UNIQUE INDEX "ai_run_dedupe_uq" ON "ai_run" ("user_id","kind","input_hash") WHERE "status" <> 'failed';--> statement-breakpoint
CREATE INDEX "ai_run_user_idx" ON "ai_run" ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "ai_run_application_idx" ON "ai_run" ("application_id","kind","created_at");--> statement-breakpoint
CREATE INDEX "ai_run_resume_idx" ON "ai_run" ("resume_id");--> statement-breakpoint
CREATE INDEX "ai_usage_day_idx" ON "ai_usage" ("day");--> statement-breakpoint
CREATE INDEX "application_board_idx" ON "application" ("user_id","status","position") WHERE "archived_at" is null;--> statement-breakpoint
CREATE INDEX "application_list_idx" ON "application" ("user_id","updated_at","id");--> statement-breakpoint
CREATE INDEX "application_due_idx" ON "application" ("next_action_at") WHERE "next_action_at" is not null and "reminder_sent_at" is null and "archived_at" is null;--> statement-breakpoint
CREATE INDEX "event_timeline_idx" ON "application_event" ("application_id","occurred_at");--> statement-breakpoint
CREATE INDEX "event_user_idx" ON "application_event" ("user_id","occurred_at");--> statement-breakpoint
CREATE INDEX "resume_user_idx" ON "resume" ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "resume_one_default_uq" ON "resume" ("user_id") WHERE "is_default";--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_application_owner_fk" FOREIGN KEY ("application_id","user_id") REFERENCES "application"("id","user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ai_run" ADD CONSTRAINT "ai_run_resume_owner_fk" FOREIGN KEY ("resume_id","user_id") REFERENCES "resume"("id","user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ai_usage" ADD CONSTRAINT "ai_usage_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "application" ADD CONSTRAINT "application_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "application_event" ADD CONSTRAINT "application_event_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "application_event" ADD CONSTRAINT "event_application_owner_fk" FOREIGN KEY ("application_id","user_id") REFERENCES "application"("id","user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "resume" ADD CONSTRAINT "resume_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;