CREATE TYPE "ai_kind" AS ENUM('jd_extract');--> statement-breakpoint
CREATE TYPE "ai_status" AS ENUM('succeeded', 'failed');--> statement-breakpoint
CREATE TYPE "application_status" AS ENUM('wishlist', 'applied', 'screening', 'interview', 'offer', 'accepted', 'rejected', 'withdrawn', 'declined', 'ghosted');--> statement-breakpoint
CREATE TYPE "priority" AS ENUM('low', 'medium', 'high');--> statement-breakpoint
CREATE TYPE "salary_period" AS ENUM('month', 'year');--> statement-breakpoint
CREATE TYPE "status_change_source" AS ENUM('user', 'import', 'system');--> statement-breakpoint
CREATE TYPE "work_mode" AS ENUM('onsite', 'remote', 'hybrid');--> statement-breakpoint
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
CREATE TABLE "ai_generations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" text NOT NULL,
	"application_id" uuid,
	"kind" "ai_kind" NOT NULL,
	"status" "ai_status" NOT NULL,
	"input_hash" varchar(64) NOT NULL,
	"output" jsonb,
	"model" text NOT NULL,
	"prompt_tokens" integer,
	"completion_tokens" integer,
	"latency_ms" integer,
	"error_code" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "application_status_history" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "application_status_history_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"application_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"from_status" "application_status",
	"to_status" "application_status" NOT NULL,
	"source" "status_change_source" DEFAULT 'user'::"status_change_source" NOT NULL,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" text NOT NULL,
	"company_name" text NOT NULL,
	"job_title" text NOT NULL,
	"job_url" text,
	"location" text,
	"work_mode" "work_mode",
	"source" text,
	"salary_min" bigint,
	"salary_max" bigint,
	"salary_currency" varchar(3),
	"salary_period" "salary_period",
	"status" "application_status" DEFAULT 'wishlist'::"application_status" NOT NULL,
	"priority" "priority" DEFAULT 'medium'::"priority" NOT NULL,
	"applied_at" date,
	"status_changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"sort_order" double precision DEFAULT 0 NOT NULL,
	"notes" text,
	"jd_text" text,
	"jd_skills" text[] DEFAULT '{}'::text[] NOT NULL,
	"archived_at" timestamp with time zone,
	"deleted_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "applications_id_user_uq" UNIQUE("id","user_id"),
	CONSTRAINT "applications_salary_range_chk" CHECK ("salary_min" is null or "salary_max" is null or "salary_min" <= "salary_max"),
	CONSTRAINT "applications_applied_at_chk" CHECK ("status" not in ('applied','screening','interview','offer','accepted') or "applied_at" is not null)
);
--> statement-breakpoint
CREATE TABLE "user_settings" (
	"user_id" text PRIMARY KEY,
	"timezone" text DEFAULT 'Asia/Ho_Chi_Minh' NOT NULL,
	"locale" varchar(5) DEFAULT 'vi' NOT NULL,
	"ai_consent_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" ("user_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" ("identifier");--> statement-breakpoint
CREATE INDEX "ai_generations_quota_idx" ON "ai_generations" ("user_id","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "ai_generations_cache_idx" ON "ai_generations" ("user_id","kind","input_hash");--> statement-breakpoint
CREATE INDEX "status_history_app_idx" ON "application_status_history" ("application_id","changed_at");--> statement-breakpoint
CREATE INDEX "status_history_user_idx" ON "application_status_history" ("user_id","to_status","changed_at");--> statement-breakpoint
CREATE INDEX "applications_board_idx" ON "applications" ("user_id","status","sort_order") WHERE "deleted_at" is null;--> statement-breakpoint
CREATE INDEX "applications_applied_idx" ON "applications" ("user_id","applied_at" DESC NULLS LAST) WHERE "deleted_at" is null;--> statement-breakpoint
CREATE INDEX "applications_dupe_idx" ON "applications" ("user_id",lower("company_name"),lower("job_title"));--> statement-breakpoint
CREATE INDEX "applications_job_url_idx" ON "applications" ("user_id","job_url") WHERE "job_url" is not null;--> statement-breakpoint
CREATE INDEX "applications_purge_idx" ON "applications" ("deleted_at") WHERE "deleted_at" is not null;--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ai_generations" ADD CONSTRAINT "ai_generations_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ai_generations" ADD CONSTRAINT "ai_generations_application_id_applications_id_fkey" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "application_status_history" ADD CONSTRAINT "status_history_application_owner_fk" FOREIGN KEY ("application_id","user_id") REFERENCES "applications"("id","user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user_settings" ADD CONSTRAINT "user_settings_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;