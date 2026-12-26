import type { applicationStatus } from "@/db/schema";
import z from "zod";

export type ApplicationStatus = (typeof applicationStatus.enumValues)[number];

export const statusLabels: Record<ApplicationStatus, string> = {
  saved: "Đã lưu",
  applied: "Đã nộp",
  screening: "Sơ tuyển",
  interview: "Phỏng vấn",
  offer: "Offer",
  rejected: "Bị từ chối",
  withdrawn: "Đã rút",
};

export const statusValues = Object.keys(statusLabels) as ApplicationStatus[];

export const createApplicationSchema = z.object({
  company: z.string().trim().min(1, "Vui lòng nhập tên công ty"),
  role: z.string().trim().min(1, "Vui lòng nhập vị trí ứng tuyển"),
  status: z.enum(statusValues),
  jobUrl: z
    .union([
      z.literal(""),
      z.url({
        protocol: /^https?$/,
        error: "Link phải bắt đầu với http:// hoặc https://",
      }),
    ])
    .transform((value) => value || null),
  jdText: z
    .string()
    .trim()
    .max(30000)
    .transform((value) => value || null),
  location: z
    .string()
    .trim()
    .max(200)
    .transform((value) => value || null),
});
