export type ApplicationStatus =
  | "Đã lưu"
  | "Đã nộp"
  | "Phỏng vấn"
  | "Offer"
  | "Bị từ chối";

export type ApplicationSource =
  | "Indeed"
  | "TopCV"
  | "LinkedIn"
  | "ITviec"
  | "Khác";

export type TimelineEventType =
  | "Phỏng vấn"
  | "Bài test"
  | "Deadline"
  | "Offer"
  | "Ghi chú";

export interface AiAnalysis {
  requiredSkills: string[];
  preferredSkills: string[];
  experience: string;
  salary: string;
  keywords: string[];
  model: string;
  analyzedAt: string;
}

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  date: string;
  note: string;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  source: ApplicationSource;
  appliedDate: string;
  link: string;
  jd: string;
  aiAnalysis: AiAnalysis | null;
  coverLetter: string;
  events: TimelineEvent[];
}

export const TODAY_STR = "2026-12-07";

export const STATUSES: ApplicationStatus[] = [
  "Đã lưu",
  "Đã nộp",
  "Phỏng vấn",
  "Offer",
  "Bị từ chối",
];

export const STATUS_META: Record<
  ApplicationStatus,
  { badge: string; dot: string; colBg: string }
> = {
  "Đã lưu": {
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
    colBg: "bg-slate-100/70",
  },
  "Đã nộp": {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
    colBg: "bg-blue-50/40",
  },
  "Phỏng vấn": {
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    colBg: "bg-amber-50/40",
  },
  Offer: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    colBg: "bg-emerald-50/40",
  },
  "Bị từ chối": {
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
    colBg: "bg-rose-50/30",
  },
};

export const EVENT_TYPE_COLORS: Record<TimelineEventType, string> = {
  "Phỏng vấn": "bg-amber-100 text-amber-700",
  "Bài test": "bg-indigo-100 text-indigo-700",
  Deadline: "bg-rose-100 text-rose-700",
  Offer: "bg-emerald-100 text-emerald-700",
  "Ghi chú": "bg-slate-100 text-slate-700",
};

export const DEMO_USER = {
  name: "Nguyễn Minh Anh",
  email: "minhanh.dev@gmail.com",
  initials: "MA",
};

export const DEMO_PROFILE = {
  skills: [
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Git",
    "REST API",
  ],
  quickSuggestions: ["SQL", "Docker", "PostgreSQL", "Next.js", "Playwright"],
  summary:
    "Sinh viên năm cuối ngành Kỹ thuật Phần mềm, có kinh nghiệm xây dựng ứng dụng web full-stack với React, TypeScript, Node.js và thiết kế giao diện responsive. Yêu thích viết code sạch, có kiểm thử tự động và học hỏi công nghệ mới.",
};

export const DEMO_AI_USAGE = {
  date: TODAY_STR,
  used: 3,
  limit: 10,
};

export const SAMPLE_APPLICATIONS: JobApplication[] = [
  {
    id: "app-1",
    company: "Shopee Vietnam",
    role: "Frontend Developer Intern (React / TypeScript)",
    status: "Phỏng vấn",
    source: "Indeed",
    appliedDate: "2026-11-27",
    link: "https://vn.indeed.com/jobs?q=shopee+frontend+intern",
    jd: "Shopee Vietnam đang tìm kiếm Thực tập sinh Frontend Developer tham gia phát triển các sản phẩm thương mại điện tử quy mô lớn.\n\nYêu cầu bắt buộc:\n- Thành thạo React, TypeScript, JavaScript (ES6+), Tailwind CSS.\n- Hiểu về REST API và quản lý mã nguồn bằng Git.\n- Có kiến thức cơ bản về SQL để làm việc cùng đội ngũ Backend.\n\nƯu tiên:\n- Đã từng dùng Docker hoặc Next.js.\n- Có dự án cá nhân đã deploy thực tế.\n\nKinh nghiệm: 0 - 1 năm (Sinh viên năm cuối / Mới ra trường).\nMức hỗ trợ: 8.000.000 - 10.000.000 VNĐ/tháng.",
    aiAnalysis: {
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
      salary: "8 - 10 triệu VNĐ/tháng",
      keywords: ["E-commerce", "ES6+", "Deploy thực tế", "Frontend"],
      model: "gemini-2.5-flash",
      analyzedAt: "27/11/2026 14:20",
    },
    coverLetter:
      "Kính gửi đội ngũ tuyển dụng Shopee Vietnam,\n\nTôi là Nguyễn Minh Anh, sinh viên năm cuối ngành Kỹ thuật Phần mềm. Tôi rất ấn tượng với vị trí Frontend Developer Intern tại Shopee và mong muốn đóng góp vào các sản phẩm thương mại điện tử quy mô lớn của công ty.\n\nQua các dự án cá nhân, tôi đã sử dụng thành thạo React, TypeScript, Tailwind CSS và Git để xây dựng giao diện tối ưu hiệu năng. Hiện tại tôi cũng đang chủ động trau dồi thêm SQL và Docker để phối hợp hiệu quả hơn với đội ngũ Backend.\n\nRất mong có cơ hội trao đổi thêm trong buổi phỏng vấn.\nTrân trọng,\nNguyễn Minh Anh",
    events: [
      {
        id: "ev-1",
        type: "Ghi chú",
        date: "2026-11-27",
        note: "Đã nộp CV + Cover Letter qua Indeed.",
      },
      {
        id: "ev-2",
        type: "Phỏng vấn",
        date: "2026-12-08",
        note: "Phỏng vấn kỹ thuật vòng 1 (Thứ Ba, 14:00) qua Google Meet. Cần ôn lại React hooks & SQL JOIN.",
      },
    ],
  },
  {
    id: "app-2",
    company: "MoMo (M_Service)",
    role: "Fullstack Engineer Intern (Node.js)",
    status: "Đã nộp",
    source: "LinkedIn",
    appliedDate: "2026-11-18",
    link: "https://www.linkedin.com/jobs/",
    jd: "Tham gia phát triển hệ thống nội bộ và mini-app cho ví điện tử MoMo.\n\nYêu cầu bắt buộc:\n- Nắm vững JavaScript, TypeScript, Node.js và React.\n- Hiểu rõ REST API, PostgreSQL và SQL.\n\nƯu tiên:\n- Biết Docker, Redis và viết unit test với Vitest.\n\nKinh nghiệm: Sinh viên năm 3, năm 4.\nTrợ cấp: Thỏa thuận theo năng lực.",
    aiAnalysis: {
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
      salary: "Thỏa thuận",
      keywords: ["Fintech", "Mini-app", "Unit Test"],
      model: "gemini-2.5-flash",
      analyzedAt: "18/11/2026 09:45",
    },
    coverLetter: "",
    events: [
      {
        id: "ev-3",
        type: "Ghi chú",
        date: "2026-11-18",
        note: "Đã gửi hồ sơ trên LinkedIn Easy Apply. Chưa thấy HR phản hồi sau hơn 2 tuần.",
      },
    ],
  },
  {
    id: "app-3",
    company: "VNG Corporation",
    role: "Software Engineer Fresher (Web)",
    status: "Đã lưu",
    source: "TopCV",
    appliedDate: "2026-12-07",
    link: "https://www.topcv.vn/",
    jd: "VNG Digital Business tuyển dụng Software Engineer Fresher phát triển ứng dụng web hiện đại.\n\nYêu cầu:\n- Thành thạo React, Next.js, TypeScript và Tailwind CSS.\n- Có kiến thức về Node.js, PostgreSQL và Git.\n- Ưu tiên ứng viên biết Playwright, CI/CD và Docker.\n\nKinh nghiệm: Dưới 1 năm kinh nghiệm.\nMức lương: 12.000.000 - 16.000.000 VNĐ/tháng.",
    aiAnalysis: null,
    coverLetter: "",
    events: [
      {
        id: "ev-4",
        type: "Deadline",
        date: "2026-12-15",
        note: "Hạn chót nộp đơn đợt tuyển Fresher cuối năm.",
      },
    ],
  },
  {
    id: "app-4",
    company: "KMS Technology",
    role: "Associate Software Engineer",
    status: "Offer",
    source: "ITviec",
    appliedDate: "2026-11-12",
    link: "https://itviec.com/",
    jd: "KMS Technology tìm kiếm Associate Software Engineer làm việc với khách hàng quốc tế.\n\nYêu cầu bắt buộc:\n- React, TypeScript, JavaScript, Node.js, Git, REST API.\nƯu tiên:\n- Tailwind CSS, CI/CD.\nKinh nghiệm: Fresher (0-1 năm).\nMức lương: 14.000.000 - 18.000.000 VNĐ.",
    aiAnalysis: {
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
      salary: "14 - 18 triệu VNĐ/tháng",
      keywords: ["Outsourcing", "English", "Agile"],
      model: "gemini-2.5-flash",
      analyzedAt: "12/11/2026 16:10",
    },
    coverLetter:
      "Kính gửi KMS Technology,\n\nTôi rất hào hứng ứng tuyển vị trí Associate Software Engineer...",
    events: [
      {
        id: "ev-5",
        type: "Bài test",
        date: "2026-11-15",
        note: "Hoàn thành bài test thuật toán & JavaScript đạt 85/100.",
      },
      {
        id: "ev-6",
        type: "Phỏng vấn",
        date: "2026-11-22",
        note: "Phỏng vấn Technical + English với Senior Engineer.",
      },
      {
        id: "ev-7",
        type: "Offer",
        date: "2026-12-03",
        note: "Nhận Offer chính thức! Hạn phản hồi trước 12/12/2026.",
      },
    ],
  },
  {
    id: "app-5",
    company: "FPT Software",
    role: "Junior React Developer",
    status: "Đã nộp",
    source: "TopCV",
    appliedDate: "2026-11-16",
    link: "https://www.topcv.vn/",
    jd: "Phát triển giao diện web cho dự án thị trường Nhật Bản bằng React, TypeScript, HTML/CSS, REST API và Git. Ưu tiên biết Docker và Figma.",
    aiAnalysis: {
      requiredSkills: [
        "React",
        "TypeScript",
        "HTML/CSS",
        "REST API",
        "Git",
      ],
      preferredSkills: ["Docker", "Figma"],
      experience: "0.5 - 1 năm",
      salary: "10 - 14 triệu VNĐ/tháng",
      keywords: ["Japan Market", "UI/UX", "React"],
      model: "gemini-2.5-flash",
      analyzedAt: "16/11/2026 11:00",
    },
    coverLetter: "",
    events: [
      {
        id: "ev-8",
        type: "Ghi chú",
        date: "2026-11-16",
        note: "Đã nộp hồ sơ qua TopCV, đang chờ phản hồi.",
      },
    ],
  },
  {
    id: "app-6",
    company: "Tiki",
    role: "Backend Intern (Go / PostgreSQL)",
    status: "Bị từ chối",
    source: "LinkedIn",
    appliedDate: "2026-11-05",
    link: "https://www.linkedin.com/jobs/",
    jd: "Xây dựng microservice bằng Go, PostgreSQL, Redis, Docker và Linux. Yêu cầu nắm vững cấu trúc dữ liệu và Git.",
    aiAnalysis: {
      requiredSkills: ["Go", "PostgreSQL", "Redis", "Docker", "Git"],
      preferredSkills: ["Linux"],
      experience: "Intern",
      salary: "7 - 9 triệu VNĐ/tháng",
      keywords: ["Microservices", "High Concurrency"],
      model: "gemini-2.5-flash",
      analyzedAt: "05/11/2026 15:30",
    },
    coverLetter: "",
    events: [
      {
        id: "ev-9",
        type: "Ghi chú",
        date: "2026-11-14",
        note: "Nhận email từ chối do chưa có kinh nghiệm Go & Redis.",
      },
    ],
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

export function daysSince(dateStr: string) {
  const d1 = new Date(`${dateStr}T00:00:00`);
  const d2 = new Date(`${TODAY_STR}T00:00:00`);
  const diff = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isNaN(diff) ? 0 : Math.max(0, diff);
}

export function isStaleApplication(app: JobApplication) {
  return app.status === "Đã nộp" && daysSince(app.appliedDate) > 14;
}

export function computeMatchScore(analysis: AiAnalysis | null) {
  if (!analysis) return null;
  const userSkills = new Set(
    DEMO_PROFILE.skills.map((s) => s.trim().toLowerCase())
  );
  const req = analysis.requiredSkills;
  const pref = analysis.preferredSkills;

  const reqMatched = req.filter((s) => userSkills.has(s.trim().toLowerCase()));
  const reqMissing = req.filter((s) => !userSkills.has(s.trim().toLowerCase()));
  const prefMatched = pref.filter((s) => userSkills.has(s.trim().toLowerCase()));
  const prefMissing = pref.filter((s) => !userSkills.has(s.trim().toLowerCase()));

  let score = 0;
  if (req.length > 0 && pref.length > 0) {
    score = Math.round(
      (reqMatched.length / req.length) * 75 +
        (prefMatched.length / pref.length) * 25
    );
  } else if (req.length > 0) {
    score = Math.round((reqMatched.length / req.length) * 100);
  } else if (pref.length > 0) {
    score = Math.round((prefMatched.length / pref.length) * 100);
  }

  return {
    score,
    reqMatched,
    reqMissing,
    prefMatched,
    prefMissing,
  };
}
