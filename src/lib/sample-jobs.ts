import type {
  AiGeneration,
  AiStatus,
  Application,
  ApplicationStatus,
  ApplicationStatusHistory,
  Priority,
  SalaryPeriod,
  StatusChangeSource,
  User,
  UserSettings,
  WorkMode,
} from "@/db/schema";

export type {
  AiGeneration,
  AiStatus,
  Application,
  ApplicationStatus,
  ApplicationStatusHistory,
  Priority,
  SalaryPeriod,
  StatusChangeSource,
  User,
  UserSettings,
  WorkMode,
};

export interface JdExtractOutput {
  requiredSkills: string[];
  preferredSkills: string[];
  experience: string | null;
  salaryText: string | null;
  keywords: string[];
  summary: string | null;
}

export const TODAY_STR = "2026-12-10";

export const APPLICATION_STATUSES: ApplicationStatus[] = [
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
];

export const APPLIED_DATE_REQUIRED_STATUSES: ReadonlySet<ApplicationStatus> =
  new Set(["applied", "screening", "interview", "offer", "accepted"]);

export const STATUS_META: Record<
  ApplicationStatus,
  { label: string; badge: string; dot: string; colBg: string }
> = {
  wishlist: {
    label: "Wishlist",
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
    colBg: "bg-slate-100/70",
  },
  applied: {
    label: "Đã nộp",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
    colBg: "bg-blue-50/40",
  },
  screening: {
    label: "Sàng lọc",
    badge: "bg-cyan-50 text-cyan-700 border-cyan-200",
    dot: "bg-cyan-500",
    colBg: "bg-cyan-50/40",
  },
  interview: {
    label: "Phỏng vấn",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    colBg: "bg-amber-50/40",
  },
  offer: {
    label: "Offer",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    colBg: "bg-emerald-50/40",
  },
  accepted: {
    label: "Đã nhận",
    badge: "bg-teal-50 text-teal-700 border-teal-200",
    dot: "bg-teal-600",
    colBg: "bg-teal-50/40",
  },
  rejected: {
    label: "Từ chối",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
    colBg: "bg-rose-50/30",
  },
  withdrawn: {
    label: "Đã rút",
    badge: "bg-zinc-100 text-zinc-700 border-zinc-200",
    dot: "bg-zinc-400",
    colBg: "bg-zinc-100/60",
  },
  declined: {
    label: "Từ chối Offer",
    badge: "bg-orange-50 text-orange-700 border-orange-200",
    dot: "bg-orange-500",
    colBg: "bg-orange-50/35",
  },
  ghosted: {
    label: "Im lặng",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
    dot: "bg-purple-400",
    colBg: "bg-purple-50/35",
  },
};

export const WORK_MODE_META: Record<
  WorkMode,
  { label: string; badge: string }
> = {
  onsite: {
    label: "Onsite",
    badge: "bg-slate-100 text-slate-700 border-slate-200",
  },
  remote: {
    label: "Remote",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  hybrid: {
    label: "Hybrid",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
};

export const PRIORITY_META: Record<
  Priority,
  { label: string; badge: string; dot: string }
> = {
  high: {
    label: "Cao",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
  },
  medium: {
    label: "Trung bình",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  low: {
    label: "Thấp",
    badge: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
  },
};

export const SALARY_PERIOD_LABELS: Record<SalaryPeriod, string> = {
  month: "tháng",
  year: "năm",
};

export const STATUS_CHANGE_SOURCE_META: Record<
  StatusChangeSource,
  { label: string; badge: string }
> = {
  user: {
    label: "Thủ công",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  import: {
    label: "Import",
    badge: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  system: {
    label: "Hệ thống",
    badge: "bg-slate-100 text-slate-700 border-slate-200",
  },
};

export const AI_STATUS_META: Record<
  AiStatus,
  { label: string; badge: string }
> = {
  succeeded: {
    label: "Thành công",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  failed: {
    label: "Thất bại",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

export const COMMON_SOURCES = [
  "Indeed",
  "TopCV",
  "LinkedIn",
  "ITviec",
  "Referral",
  "Khác",
] as const;

export const DEMO_USER: User = {
  id: "user_demo_01",
  name: "Nguyễn Minh Anh",
  email: "minhanh.dev@gmail.com",
  emailVerified: true,
  image: null,
  createdAt: new Date("2026-11-01T08:00:00Z"),
  updatedAt: new Date("2026-12-08T09:30:00Z"),
};

export const DEMO_USER_SETTINGS: UserSettings = {
  userId: DEMO_USER.id,
  timezone: "Asia/Ho_Chi_Minh",
  locale: "vi",
  aiConsentAt: new Date("2026-11-01T08:05:00Z"),
  createdAt: new Date("2026-11-01T08:00:00Z"),
  updatedAt: new Date("2026-12-01T10:00:00Z"),
};

export const DEMO_AI_QUOTA = {
  usedToday: 3,
  dailyLimit: 20,
};

export const SAMPLE_APPLICATIONS: Application[] = [
  {
    id: "app-1",
    userId: DEMO_USER.id,
    companyName: "Shopee Vietnam",
    jobTitle: "Frontend Developer Intern (React / TypeScript)",
    jobUrl: "https://vn.indeed.com/jobs?q=shopee+frontend+intern",
    location: "TP. Hồ Chí Minh",
    workMode: "hybrid",
    source: "Indeed",
    salaryMin: 8000000,
    salaryMax: 10000000,
    salaryCurrency: "VND",
    salaryPeriod: "month",
    status: "interview",
    priority: "high",
    appliedAt: "2026-11-27",
    statusChangedAt: new Date("2026-12-05T07:20:00Z"),
    sortOrder: 100,
    notes:
      "Phỏng vấn kỹ thuật vòng 1 (Thứ Ba, 14:00) qua Google Meet. Cần ôn lại React hooks & SQL JOIN.",
    jdText:
      "Shopee Vietnam đang tìm kiếm Thực tập sinh Frontend Developer tham gia phát triển các sản phẩm thương mại điện tử quy mô lớn.\n\nYêu cầu bắt buộc:\n- Thành thạo React, TypeScript, JavaScript (ES6+), Tailwind CSS.\n- Hiểu về REST API và quản lý mã nguồn bằng Git.\n- Có kiến thức cơ bản về SQL để làm việc cùng đội ngũ Backend.\n\nƯu tiên:\n- Đã từng dùng Docker hoặc Next.js.\n- Có dự án cá nhân đã deploy thực tế.\n\nKinh nghiệm: 0 - 1 năm (Sinh viên năm cuối / Mới ra trường).\nMức hỗ trợ: 8.000.000 - 10.000.000 VNĐ/tháng.",
    jdSkills: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Git",
      "SQL",
      "Docker",
      "Next.js",
    ],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-11-27T07:10:00Z"),
    updatedAt: new Date("2026-12-05T07:20:00Z"),
  },
  {
    id: "app-2",
    userId: DEMO_USER.id,
    companyName: "MoMo (M_Service)",
    jobTitle: "Fullstack Engineer Intern (Node.js)",
    jobUrl: "https://www.linkedin.com/jobs/",
    location: "TP. Hồ Chí Minh",
    workMode: "onsite",
    source: "LinkedIn",
    salaryMin: 9000000,
    salaryMax: 12000000,
    salaryCurrency: "VND",
    salaryPeriod: "month",
    status: "applied",
    priority: "high",
    appliedAt: "2026-11-18",
    statusChangedAt: new Date("2026-11-18T02:45:00Z"),
    sortOrder: 100,
    notes:
      "Đã gửi hồ sơ trên LinkedIn Easy Apply. Chưa thấy HR phản hồi sau hơn 3 tuần.",
    jdText:
      "Tham gia phát triển hệ thống nội bộ và mini-app cho ví điện tử MoMo.\n\nYêu cầu bắt buộc:\n- Nắm vững JavaScript, TypeScript, Node.js và React.\n- Hiểu rõ REST API, PostgreSQL và SQL.\n\nƯu tiên:\n- Biết Docker, Redis và viết unit test với Vitest.\n\nKinh nghiệm: Sinh viên năm 3, năm 4.\nTrợ cấp: Thỏa thuận theo năng lực.",
    jdSkills: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "React",
      "REST API",
      "PostgreSQL",
      "SQL",
    ],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-11-18T02:40:00Z"),
    updatedAt: new Date("2026-11-18T02:45:00Z"),
  },
  {
    id: "app-3",
    userId: DEMO_USER.id,
    companyName: "VNG Corporation",
    jobTitle: "Software Engineer Fresher (Web)",
    jobUrl: "https://www.topcv.vn/",
    location: "TP. Hồ Chí Minh",
    workMode: "hybrid",
    source: "TopCV",
    salaryMin: 12000000,
    salaryMax: 16000000,
    salaryCurrency: "VND",
    salaryPeriod: "month",
    status: "wishlist",
    priority: "medium",
    appliedAt: null,
    statusChangedAt: new Date("2026-12-07T04:00:00Z"),
    sortOrder: 100,
    notes: "Hạn chót nộp đơn đợt tuyển Fresher cuối năm: 15/12/2026.",
    jdText:
      "VNG Digital Business tuyển dụng Software Engineer Fresher phát triển ứng dụng web hiện đại.\n\nYêu cầu:\n- Thành thạo React, Next.js, TypeScript và Tailwind CSS.\n- Có kiến thức về Node.js, PostgreSQL và Git.\n- Ưu tiên ứng viên biết Playwright, CI/CD và Docker.\n\nKinh nghiệm: Dưới 1 năm kinh nghiệm.\nMức lương: 12.000.000 - 16.000.000 VNĐ/tháng.",
    jdSkills: [],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-12-07T04:00:00Z"),
    updatedAt: new Date("2026-12-07T04:00:00Z"),
  },
  {
    id: "app-4",
    userId: DEMO_USER.id,
    companyName: "KMS Technology",
    jobTitle: "Associate Software Engineer",
    jobUrl: "https://itviec.com/",
    location: "Đà Nẵng / TP.HCM",
    workMode: "hybrid",
    source: "ITviec",
    salaryMin: 14000000,
    salaryMax: 18000000,
    salaryCurrency: "VND",
    salaryPeriod: "month",
    status: "offer",
    priority: "high",
    appliedAt: "2026-11-12",
    statusChangedAt: new Date("2026-12-03T09:10:00Z"),
    sortOrder: 100,
    notes:
      "Nhận Offer chính thức! Lương net thử việc 15M, hạn phản hồi trước 14/12/2026.",
    jdText:
      "KMS Technology tìm kiếm Associate Software Engineer làm việc với khách hàng quốc tế.\n\nYêu cầu bắt buộc:\n- React, TypeScript, JavaScript, Node.js, Git, REST API.\nƯu tiên:\n- Tailwind CSS, CI/CD.\nKinh nghiệm: Fresher (0-1 năm).\nMức lương: 14.000.000 - 18.000.000 VNĐ.",
    jdSkills: [
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Git",
      "REST API",
      "Tailwind CSS",
      "CI/CD",
    ],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-11-12T08:00:00Z"),
    updatedAt: new Date("2026-12-03T09:10:00Z"),
  },
  {
    id: "app-5",
    userId: DEMO_USER.id,
    companyName: "FPT Software",
    jobTitle: "Junior React Developer",
    jobUrl: "https://www.topcv.vn/",
    location: "Hà Nội",
    workMode: "onsite",
    source: "TopCV",
    salaryMin: 10000000,
    salaryMax: 14000000,
    salaryCurrency: "VND",
    salaryPeriod: "month",
    status: "screening",
    priority: "medium",
    appliedAt: "2026-12-01",
    statusChangedAt: new Date("2026-12-04T03:30:00Z"),
    sortOrder: 100,
    notes: "HR đã gọi điện trao đổi 15 phút về lịch rảnh và mức lương mong muốn.",
    jdText:
      "Phát triển giao diện web cho dự án thị trường Nhật Bản bằng React, TypeScript, HTML/CSS, REST API và Git. Ưu tiên biết Docker và Figma.",
    jdSkills: ["React", "TypeScript", "HTML/CSS", "REST API", "Git"],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-12-01T04:00:00Z"),
    updatedAt: new Date("2026-12-04T03:30:00Z"),
  },
  {
    id: "app-6",
    userId: DEMO_USER.id,
    companyName: "Tiki",
    jobTitle: "Backend Intern (Go / PostgreSQL)",
    jobUrl: "https://www.linkedin.com/jobs/",
    location: "TP. Hồ Chí Minh",
    workMode: "onsite",
    source: "LinkedIn",
    salaryMin: 7000000,
    salaryMax: 9000000,
    salaryCurrency: "VND",
    salaryPeriod: "month",
    status: "rejected",
    priority: "low",
    appliedAt: "2026-11-05",
    statusChangedAt: new Date("2026-11-14T08:30:00Z"),
    sortOrder: 100,
    notes: "Nhận email từ chối do chưa có kinh nghiệm Go & Redis thực tế.",
    jdText:
      "Xây dựng microservice bằng Go, PostgreSQL, Redis, Docker và Linux. Yêu cầu nắm vững cấu trúc dữ liệu và Git.",
    jdSkills: ["Go", "PostgreSQL", "Redis", "Docker", "Git", "Linux"],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-11-05T08:15:00Z"),
    updatedAt: new Date("2026-11-14T08:30:00Z"),
  },
  {
    id: "app-7",
    userId: DEMO_USER.id,
    companyName: "ZaloPay",
    jobTitle: "Frontend Engineer (Next.js)",
    jobUrl: "https://itviec.com/",
    location: "Remote (Việt Nam)",
    workMode: "remote",
    source: "ITviec",
    salaryMin: 1100,
    salaryMax: 1600,
    salaryCurrency: "USD",
    salaryPeriod: "month",
    status: "ghosted",
    priority: "medium",
    appliedAt: "2026-11-08",
    statusChangedAt: new Date("2026-12-02T00:00:00Z"),
    sortOrder: 100,
    notes: "Quá 3 tuần sau khi gửi CV không có phản hồi từ bộ phận tuyển dụng.",
    jdText:
      "Phát triển cổng thanh toán web sử dụng Next.js, TypeScript, Tailwind CSS và Playwright.",
    jdSkills: ["Next.js", "TypeScript", "Tailwind CSS", "Playwright"],
    archivedAt: null,
    deletedAt: null,
    createdAt: new Date("2026-11-08T05:00:00Z"),
    updatedAt: new Date("2026-12-02T00:00:00Z"),
  },
];

export const SAMPLE_STATUS_HISTORY: ApplicationStatusHistory[] = [
  {
    id: 1,
    applicationId: "app-1",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "applied",
    source: "user",
    changedAt: new Date("2026-11-27T07:10:00Z"),
  },
  {
    id: 2,
    applicationId: "app-1",
    userId: DEMO_USER.id,
    fromStatus: "applied",
    toStatus: "screening",
    source: "user",
    changedAt: new Date("2026-12-01T03:00:00Z"),
  },
  {
    id: 3,
    applicationId: "app-1",
    userId: DEMO_USER.id,
    fromStatus: "screening",
    toStatus: "interview",
    source: "user",
    changedAt: new Date("2026-12-05T07:20:00Z"),
  },
  {
    id: 4,
    applicationId: "app-2",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "applied",
    source: "user",
    changedAt: new Date("2026-11-18T02:45:00Z"),
  },
  {
    id: 5,
    applicationId: "app-3",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "wishlist",
    source: "import",
    changedAt: new Date("2026-12-07T04:00:00Z"),
  },
  {
    id: 6,
    applicationId: "app-4",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "applied",
    source: "user",
    changedAt: new Date("2026-11-12T08:00:00Z"),
  },
  {
    id: 7,
    applicationId: "app-4",
    userId: DEMO_USER.id,
    fromStatus: "applied",
    toStatus: "interview",
    source: "user",
    changedAt: new Date("2026-11-22T06:00:00Z"),
  },
  {
    id: 8,
    applicationId: "app-4",
    userId: DEMO_USER.id,
    fromStatus: "interview",
    toStatus: "offer",
    source: "user",
    changedAt: new Date("2026-12-03T09:10:00Z"),
  },
  {
    id: 9,
    applicationId: "app-5",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "applied",
    source: "user",
    changedAt: new Date("2026-12-01T04:00:00Z"),
  },
  {
    id: 10,
    applicationId: "app-5",
    userId: DEMO_USER.id,
    fromStatus: "applied",
    toStatus: "screening",
    source: "user",
    changedAt: new Date("2026-12-04T03:30:00Z"),
  },
  {
    id: 11,
    applicationId: "app-6",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "applied",
    source: "user",
    changedAt: new Date("2026-11-05T08:15:00Z"),
  },
  {
    id: 12,
    applicationId: "app-6",
    userId: DEMO_USER.id,
    fromStatus: "applied",
    toStatus: "rejected",
    source: "user",
    changedAt: new Date("2026-11-14T08:30:00Z"),
  },
  {
    id: 13,
    applicationId: "app-7",
    userId: DEMO_USER.id,
    fromStatus: null,
    toStatus: "applied",
    source: "user",
    changedAt: new Date("2026-11-08T05:00:00Z"),
  },
  {
    id: 14,
    applicationId: "app-7",
    userId: DEMO_USER.id,
    fromStatus: "applied",
    toStatus: "ghosted",
    source: "system",
    changedAt: new Date("2026-12-02T00:00:00Z"),
  },
];

export const SAMPLE_AI_GENERATIONS: AiGeneration[] = [
  {
    id: "ai-gen-1",
    userId: DEMO_USER.id,
    applicationId: "app-1",
    kind: "jd_extract",
    status: "succeeded",
    inputHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    output: {
      requiredSkills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "REST API",
        "Git",
        "SQL",
      ],
      preferredSkills: ["Docker", "Next.js"],
      experience: "0 - 1 năm (Intern / Fresher)",
      salaryText: "8.000.000 - 10.000.000 VNĐ/tháng",
      keywords: ["E-commerce", "ES6+", "Deploy thực tế", "Frontend"],
      summary:
        "Vị trí Frontend Developer Intern tập trung vào React, TypeScript, Tailwind CSS và phối hợp với đội Backend qua REST API & SQL.",
    } satisfies JdExtractOutput,
    model: "gemini-2.5-flash",
    promptTokens: 412,
    completionTokens: 168,
    latencyMs: 1240,
    errorCode: null,
    createdAt: new Date("2026-11-27T07:20:00Z"),
  },
  {
    id: "ai-gen-2",
    userId: DEMO_USER.id,
    applicationId: "app-2",
    kind: "jd_extract",
    status: "succeeded",
    inputHash: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    output: {
      requiredSkills: [
        "JavaScript",
        "TypeScript",
        "Node.js",
        "React",
        "REST API",
        "PostgreSQL",
        "SQL",
      ],
      preferredSkills: ["Docker", "Redis", "Vitest"],
      experience: "Sinh viên năm 3 - năm 4",
      salaryText: "Thỏa thuận theo năng lực",
      keywords: ["Fintech", "Mini-app", "Unit Test"],
      summary:
        "Phát triển hệ thống nội bộ và mini-app cho ví điện tử với Node.js, React và PostgreSQL.",
    } satisfies JdExtractOutput,
    model: "gemini-2.5-flash",
    promptTokens: 380,
    completionTokens: 152,
    latencyMs: 1120,
    errorCode: null,
    createdAt: new Date("2026-11-18T02:46:00Z"),
  },
  {
    id: "ai-gen-3",
    userId: DEMO_USER.id,
    applicationId: "app-4",
    kind: "jd_extract",
    status: "succeeded",
    inputHash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    output: {
      requiredSkills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Git",
        "REST API",
      ],
      preferredSkills: ["Tailwind CSS", "CI/CD"],
      experience: "0 - 1 năm (Fresher)",
      salaryText: "14.000.000 - 18.000.000 VNĐ",
      keywords: ["Outsourcing", "English", "Agile"],
      summary:
        "Vị trí Associate Software Engineer full-stack JavaScript/TypeScript làm việc trong dự án quốc tế.",
    } satisfies JdExtractOutput,
    model: "gemini-2.5-flash",
    promptTokens: 345,
    completionTokens: 141,
    latencyMs: 980,
    errorCode: null,
    createdAt: new Date("2026-11-12T09:10:00Z"),
  },
  {
    id: "ai-gen-4",
    userId: DEMO_USER.id,
    applicationId: "app-3",
    kind: "jd_extract",
    status: "failed",
    inputHash: "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35",
    output: null,
    model: "gemini-2.5-flash",
    promptTokens: 290,
    completionTokens: null,
    latencyMs: 30012,
    errorCode: "UPSTREAM_TIMEOUT",
    createdAt: new Date("2026-12-07T04:05:00Z"),
  },
];

export function getInitials(name: string) {
  const cleaned = (name || "CT").replace(/[^\p{L}\p{N}\s]/gu, " ").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (!parts.length) return "CT";
  return parts.length >= 2
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

export function daysSince(dateStr: string | null) {
  if (!dateStr) return 0;
  const d1 = new Date(`${dateStr}T00:00:00`);
  const d2 = new Date(`${TODAY_STR}T00:00:00`);
  const diff = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isNaN(diff) ? 0 : Math.max(0, diff);
}

export function isStaleApplication(app: Application) {
  return (
    app.status === "applied" &&
    app.appliedAt !== null &&
    daysSince(app.appliedAt) > 14
  );
}

export function formatSalaryRange(app: Application): string | null {
  if (app.salaryMin === null && app.salaryMax === null) return null;
  const currency = app.salaryCurrency ?? "VND";
  const period = app.salaryPeriod
    ? `/${SALARY_PERIOD_LABELS[app.salaryPeriod]}`
    : "";

  const formatAmount = (amount: number) => {
    if (currency === "VND" && amount >= 1_000_000) {
      const millions = amount / 1_000_000;
      return Number.isInteger(millions) ? `${millions}tr` : `${millions.toFixed(1)}tr`;
    }
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  if (app.salaryMin !== null && app.salaryMax !== null) {
    return `${formatAmount(app.salaryMin)} - ${formatAmount(app.salaryMax)} ${currency}${period}`;
  }
  if (app.salaryMin !== null) {
    return `Từ ${formatAmount(app.salaryMin)} ${currency}${period}`;
  }
  return `Đến ${formatAmount(app.salaryMax!)} ${currency}${period}`;
}

export function formatDateTime(
  date: Date,
  timezone = DEMO_USER_SETTINGS.timezone,
) {
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: timezone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function parseJdExtractOutput(output: unknown): JdExtractOutput | null {
  if (!output || typeof output !== "object") return null;
  const raw = output as Partial<JdExtractOutput>;
  return {
    requiredSkills: Array.isArray(raw.requiredSkills) ? raw.requiredSkills : [],
    preferredSkills: Array.isArray(raw.preferredSkills)
      ? raw.preferredSkills
      : [],
    experience: typeof raw.experience === "string" ? raw.experience : null,
    salaryText: typeof raw.salaryText === "string" ? raw.salaryText : null,
    keywords: Array.isArray(raw.keywords) ? raw.keywords : [],
    summary: typeof raw.summary === "string" ? raw.summary : null,
  };
}

export function getLatestAiGeneration(
  applicationId: string,
): AiGeneration | undefined {
  return SAMPLE_AI_GENERATIONS.filter(
    (item) => item.applicationId === applicationId,
  ).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];
}

export function getStatusHistoryForApplication(
  applicationId: string,
): ApplicationStatusHistory[] {
  return SAMPLE_STATUS_HISTORY.filter(
    (item) => item.applicationId === applicationId,
  ).sort((a, b) => b.changedAt.getTime() - a.changedAt.getTime());
}
