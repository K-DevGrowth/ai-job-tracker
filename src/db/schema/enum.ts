import { pgEnum } from "drizzle-orm/pg-core";

export const applicationStatus = pgEnum("application_status", [
  "wishlist",
  "applied",
  "screening",
  "interview",
  "offer",
  "accepted",
  "rejected",
  "withdrawn",
  "declined",
  "ghosted",
]);
export const workMode = pgEnum("work_mode", ["onsite", "remote", "hybrid"]);
export const priority = pgEnum("priority", ["low", "medium", "high"]);
export const salaryPeriod = pgEnum("salary_period", ["month", "year"]);
export const statusChangeSource = pgEnum("status_change_source", [
  "user",
  "import",
  "system",
]);
export const aiKind = pgEnum("ai_kind", ["jd_extract"]); // P1 thêm: cv_match, cover_letter...
export const aiStatus = pgEnum("ai_status", ["succeeded", "failed"]);

export type ApplicationStatus = (typeof applicationStatus.enumValues)[number];
export type WorkMode = (typeof workMode.enumValues)[number];
export type Priority = (typeof priority.enumValues)[number];
export type SalaryPeriod = (typeof salaryPeriod.enumValues)[number];
export type StatusChangeSource =
  (typeof statusChangeSource.enumValues)[number];
export type AiKind = (typeof aiKind.enumValues)[number];
export type AiStatus = (typeof aiStatus.enumValues)[number];
