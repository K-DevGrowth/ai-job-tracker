import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  doublePrecision,
  foreignKey,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export * from "./auth-schema";

export const applicationStatus = pgEnum("application_status", [
  "saved",
  "applied",
  "screening",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
]);
export const workMode = pgEnum("work_mode", ["onsite", "hybrid", "remote"]);
export const eventType = pgEnum("event_type", [
  "created",
  "status_changed",
  "note",
  "interview",
  "reminder_sent",
]);
export const aiKind = pgEnum("ai_kind", [
  "extract_jd",
  "match",
  "cover_letter",
  "follow_up_email",
]);
export const aiStatus = pgEnum("ai_status", ["pending", "succeeded", "failed"]);

const tz = (name: string) => timestamp(name, { withTimezone: true });
const createdAt = () => tz("created_at").notNull().defaultNow();
const updatedAt = () =>
  tz("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());
const ownerId = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });

export const resume = pgTable(
  "resume",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: ownerId(),
    name: text("name").notNull(),
    contentText: text("content_text").notNull(),
    isDefault: boolean("is_default").notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    // Đích cho composite FK: bảo đảm bảng con trỏ đúng CV của cùng user
    unique("resume_id_user_uq").on(t.id, t.userId),
    index("resume_user_idx").on(t.userId),
    uniqueIndex("resume_one_default_uq")
      .on(t.userId)
      .where(sql`${t.isDefault}`),
    check("resume_length_chk", sql`char_length(${t.contentText}) <= 50000`),
  ],
);

export const application = pgTable(
  "application",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: ownerId(),
    company: text("company").notNull(),
    role: text("role").notNull(),
    jobUrl: text("job_url"),
    jdText: text("jd_text"),
    location: text("location"),
    workMode: workMode("work_mode"),
    salaryMin: integer("salary_min"),
    salaryMax: integer("salary_max"),
    currency: text("currency"),
    status: applicationStatus("status").notNull().default("saved"),
    position: doublePrecision("position").notNull(), // thứ tự trong cột Kanban
    appliedAt: tz("applied_at"),
    nextActionAt: tz("next_action_at"),
    reminderSentAt: tz("reminder_sent_at"),
    archivedAt: tz("archived_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    unique("application_id_user_uq").on(t.id, t.userId),
    index("application_board_idx")
      .on(t.userId, t.status, t.position)
      .where(sql`${t.archivedAt} is null`),
    index("application_list_idx").on(t.userId, t.updatedAt, t.id),
    index("application_due_idx")
      .on(t.nextActionAt)
      .where(
        sql`${t.nextActionAt} is not null and ${t.reminderSentAt} is null and ${t.archivedAt} is null`,
      ),
    check("application_salary_chk", sql`${t.salaryMin} <= ${t.salaryMax}`),
    check("application_jd_length_chk", sql`char_length(${t.jdText}) <= 30000`),
  ],
);

export const applicationEvent = pgTable(
  "application_event",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    applicationId: uuid("application_id").notNull(),
    userId: ownerId(),
    type: eventType("type").notNull(),
    fromStatus: applicationStatus("from_status"),
    toStatus: applicationStatus("to_status"),
    note: text("note"),
    occurredAt: tz("occurred_at").notNull().defaultNow(),
  },
  (t) => [
    foreignKey({
      name: "event_application_owner_fk",
      columns: [t.applicationId, t.userId],
      foreignColumns: [application.id, application.userId],
    }).onDelete("cascade"),
    index("event_timeline_idx").on(t.applicationId, t.occurredAt),
    index("event_user_idx").on(t.userId, t.occurredAt),
    check(
      "event_to_status_chk",
      sql`${t.type} not in ('created', 'status_changed') or ${t.toStatus} is not null`,
    ),
  ],
);

export const aiRun = pgTable(
  "ai_run",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: ownerId(),
    applicationId: uuid("application_id"), // null khi trích JD trước lúc tạo đơn
    resumeId: uuid("resume_id"),
    kind: aiKind("kind").notNull(),
    status: aiStatus("status").notNull().default("pending"),
    inputHash: text("input_hash").notNull(), // gồm cả applicationId và resumeId
    model: text("model").notNull(),
    promptVersion: text("prompt_version").notNull(),
    output: jsonb("output"),
    inputTokens: integer("input_tokens"),
    outputTokens: integer("output_tokens"),
    error: text("error"),
    createdAt: createdAt(),
    finishedAt: tz("finished_at"),
  },
  (t) => [
    foreignKey({
      name: "ai_run_application_owner_fk",
      columns: [t.applicationId, t.userId],
      foreignColumns: [application.id, application.userId],
    }).onDelete("cascade"),
    foreignKey({
      name: "ai_run_resume_owner_fk",
      columns: [t.resumeId, t.userId],
      foreignColumns: [resume.id, resume.userId],
    }).onDelete("cascade"),
    uniqueIndex("ai_run_dedupe_uq")
      .on(t.userId, t.kind, t.inputHash)
      .where(sql`${t.status} <> 'failed'`),
    index("ai_run_user_idx").on(t.userId, t.createdAt),
    index("ai_run_application_idx").on(t.applicationId, t.kind, t.createdAt),
    index("ai_run_resume_idx").on(t.resumeId),
    check(
      "ai_run_refs_chk",
      sql`${t.kind} = 'extract_jd' or ${t.applicationId} is not null`,
    ),
    check(
      "ai_run_resume_chk",
      sql`${t.kind} not in ('match', 'cover_letter') or ${t.resumeId} is not null`,
    ),
    check(
      "ai_run_output_chk",
      sql`${t.status} <> 'succeeded' or ${t.output} is not null`,
    ),
  ],
);

// Tách quota khỏi ai_run: xóa đơn hay CV không làm hồi lại lượt đã dùng
export const aiUsage = pgTable(
  "ai_usage",
  {
    userId: ownerId(),
    day: date("day").notNull(),
    count: integer("count").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.day] }),
    index("ai_usage_day_idx").on(t.day), // trần toàn hệ thống: sum(count) theo ngày
  ],
);
