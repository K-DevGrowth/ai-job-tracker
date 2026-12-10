// Schema nghiệp vụ P0: đơn ứng tuyển + pipeline + lịch sử trạng thái + AI nhập nhanh JD.
// P1 (interviews, contacts, reminders, documents, cv_match...) sẽ thêm bằng migration cộng thêm,
// không phải sửa các bảng dưới đây (trừ vài cột nullable/default).
import { sql } from "drizzle-orm";
import {
  pgTable,
  uuid,
  text,
  varchar,
  integer,
  bigint,
  doublePrecision,
  date,
  timestamp,
  jsonb,
  index,
  unique,
  foreignKey,
  check,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";
import {
  aiKind,
  aiStatus,
  applicationStatus,
  priority,
  salaryPeriod,
  statusChangeSource,
  workMode,
} from "./enum";

const tstz = (name: string) => timestamp(name, { withTimezone: true });
const createdAt = () => tstz("created_at").defaultNow().notNull();
const updatedAt = () =>
  tstz("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull();
const userIdFk = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }); // BR-02: xóa tài khoản -> xóa hết

/* --------------------------- user_settings -------------------------- */

export const userSettings = pgTable("user_settings", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  timezone: text("timezone").notNull().default("Asia/Ho_Chi_Minh"), // BR-05, BR-10
  locale: varchar("locale", { length: 5 }).notNull().default("vi"),
  aiConsentAt: tstz("ai_consent_at"), // BR-14: null = chưa xem thông báo AI
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/* ---------------------------- applications --------------------------- */

export const applications = pgTable(
  "applications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: userIdFk(),

    companyName: text("company_name").notNull(),
    jobTitle: text("job_title").notNull(),
    jobUrl: text("job_url"),
    location: text("location"),
    workMode: workMode("work_mode"),
    source: text("source"),

    salaryMin: bigint("salary_min", { mode: "number" }),
    salaryMax: bigint("salary_max", { mode: "number" }),
    salaryCurrency: varchar("salary_currency", { length: 3 }), // ISO 4217
    salaryPeriod: salaryPeriod("salary_period"),

    status: applicationStatus("status").notNull().default("wishlist"),
    priority: priority("priority").notNull().default("medium"),
    appliedAt: date("applied_at"), // ngày người dùng nộp đơn (theo múi giờ của họ)
    statusChangedAt: tstz("status_changed_at").defaultNow().notNull(),
    sortOrder: doublePrecision("sort_order").notNull().default(0), // thứ tự trong cột kanban

    notes: text("notes"),
    jdText: text("jd_text"), // query danh sách: chọn cột tường minh, đừng select *
    jdSkills: text("jd_skills")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),

    archivedAt: tstz("archived_at"),
    deletedAt: tstz("deleted_at"), // BR-02: xóa mềm, purge sau 30 ngày
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    unique("applications_id_user_uq").on(t.id, t.userId), // đích của FK kép
    index("applications_board_idx")
      .on(t.userId, t.status, t.sortOrder)
      .where(sql`${t.deletedAt} is null`),
    index("applications_applied_idx")
      .on(t.userId, t.appliedAt.desc())
      .where(sql`${t.deletedAt} is null`),
    // BR-03: cảnh báo trùng công ty + vị trí.
    index("applications_dupe_idx").on(
      t.userId,
      sql`lower(${t.companyName})`,
      sql`lower(${t.jobTitle})`,
    ),
    index("applications_job_url_idx")
      .on(t.userId, t.jobUrl)
      .where(sql`${t.jobUrl} is not null`),
    index("applications_purge_idx")
      .on(t.deletedAt)
      .where(sql`${t.deletedAt} is not null`),

    check(
      "applications_salary_range_chk",
      sql`${t.salaryMin} is null or ${t.salaryMax} is null or ${t.salaryMin} <= ${t.salaryMax}`,
    ),
    // BR-05: từ Applied đến Accepted bắt buộc có ngày nộp.
    check(
      "applications_applied_at_chk",
      sql`${t.status} not in ('applied','screening','interview','offer','accepted') or ${t.appliedAt} is not null`,
    ),
  ],
);

/* ---------------------- application_status_history ------------------- */

export const applicationStatusHistory = pgTable(
  "application_status_history",
  {
    id: bigint("id", { mode: "number" })
      .primaryKey()
      .generatedAlwaysAsIdentity(),
    applicationId: uuid("application_id").notNull(),
    userId: text("user_id").notNull(),
    fromStatus: applicationStatus("from_status"), // null = lần tạo đầu tiên
    toStatus: applicationStatus("to_status").notNull(),
    source: statusChangeSource("source").notNull().default("user"),
    changedAt: tstz("changed_at").defaultNow().notNull(),
  },
  (t) => [
    foreignKey({
      name: "status_history_application_owner_fk",
      columns: [t.applicationId, t.userId],
      foreignColumns: [applications.id, applications.userId],
    }).onDelete("cascade"),
    index("status_history_app_idx").on(t.applicationId, t.changedAt),
    index("status_history_user_idx").on(t.userId, t.toStatus, t.changedAt),
  ],
);

/* ---------------------------- ai_generations ------------------------- */
// Nhật ký + cache + đếm quota (BR-13, BR-15). application_id dùng SET NULL để xóa đơn
// không làm giảm quota đã dùng; kiểm tra chủ sở hữu ở tầng ứng dụng.

export const aiGenerations = pgTable(
  "ai_generations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: userIdFk(),
    applicationId: uuid("application_id").references(() => applications.id, {
      onDelete: "set null",
    }),
    kind: aiKind("kind").notNull(),
    status: aiStatus("status").notNull(),
    inputHash: varchar("input_hash", { length: 64 }).notNull(),
    output: jsonb("output"),
    model: text("model").notNull(),
    promptTokens: integer("prompt_tokens"),
    completionTokens: integer("completion_tokens"),
    latencyMs: integer("latency_ms"),
    errorCode: text("error_code"),
    createdAt: createdAt(),
  },
  (t) => [
    index("ai_generations_quota_idx").on(t.userId, t.createdAt.desc()),
    index("ai_generations_cache_idx").on(t.userId, t.kind, t.inputHash),
  ],
);

export type UserSettings = typeof userSettings.$inferSelect;
export type NewUserSettings = typeof userSettings.$inferInsert;
export type Application = typeof applications.$inferSelect;
export type NewApplication = typeof applications.$inferInsert;
export type ApplicationStatusHistory =
  typeof applicationStatusHistory.$inferSelect;
export type NewApplicationStatusHistory =
  typeof applicationStatusHistory.$inferInsert;
export type AiGeneration = typeof aiGenerations.$inferSelect;
export type NewAiGeneration = typeof aiGenerations.$inferInsert;
