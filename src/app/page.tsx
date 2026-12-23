import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  CpuIcon,
  FileTextIcon,
  KanbanIcon,
  TargetIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: KanbanIcon,
    title: "Bảng Kanban & lọc thông minh",
    description:
      "Kéo thả trạng thái mượt mà, tự phát hiện các đơn nộp trên 14 ngày chưa có phản hồi.",
  },
  {
    icon: CpuIcon,
    title: "Trích xuất JD bằng AI",
    description:
      "Dán JD dài vào, nhận lại ngay kỹ năng bắt buộc, ưu tiên, kinh nghiệm và mức lương.",
  },
  {
    icon: TargetIcon,
    title: "Tính điểm khớp minh bạch",
    description:
      "So khớp bằng code với hồ sơ kỹ năng của bạn, chỉ rõ phần đã có và phần còn thiếu.",
  },
  {
    icon: FileTextIcon,
    title: "Cover letter streaming",
    description:
      "AI viết nháp thư theo thời gian thực, cho phép sửa và lưu ngay trên đơn.",
  },
];

const steps = [
  {
    title: "Lưu tin & dán JD",
    description: "Copy nội dung JD từ Indeed, TopCV hay LinkedIn vào ứng dụng.",
  },
  {
    title: "Phân tích & so khớp",
    description:
      "Xem điểm khớp, kỹ năng còn thiếu và sinh bản nháp cover letter.",
  },
  {
    title: "Theo dõi đến khi nhận offer",
    description:
      "Kéo thẻ sang Phỏng vấn, ghi lịch test, câu hỏi và hạn chót trên timeline.",
  },
];

const matchedSkills = ["React", "TypeScript", "Git"];
const missingSkills = ["SQL", "Docker"];

const boardColumns = [
  { title: "Đã nộp (2)", company: "MoMo Intern" },
  { title: "Phỏng vấn (1)", company: "Shopee VN" },
  { title: "Offer (1)", company: "KMS Tech" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-30 border-b bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="font-semibold">
            JobTrack AI
          </Link>
          <nav className="flex items-center gap-2">
            <Link
              href="/sign-in"
              className={buttonVariants({ variant: "ghost" })}
            >
              Đăng nhập
            </Link>
            <Link href="/dashboard" className={buttonVariants()}>
              Dùng thử demo
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Quản lý đơn ứng tuyển và đọc nhanh JD bằng AI
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Thay file Excel rời rạc bằng bảng Kanban trực quan. Dán JD vào để
              AI trích xuất kỹ năng, tính điểm khớp với hồ sơ và soạn nháp cover
              letter.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className={buttonVariants({ size: "lg" })}
              >
                Dùng thử tài khoản demo
                <ArrowRightIcon />
              </Link>
              <Link
                href="/sign-up"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                Tạo tài khoản
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              Không cần thẻ tín dụng. Dữ liệu tách biệt theo tài khoản.
            </p>
          </div>

          {/* Khung xem trước, cùng nền với cột bên trái của trang đăng nhập */}
          <div className="rounded-xl bg-primary p-3 sm:p-6">
            <div className="space-y-3 rounded-lg bg-background p-4 text-foreground">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">
                    Frontend Developer Intern
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Shopee Vietnam, từ Indeed
                  </p>
                </div>
                <span className="rounded-full border px-2.5 py-1 text-xs font-medium">
                  Khớp 70%
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5 text-xs">
                {matchedSkills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-1 rounded-md bg-muted px-2 py-1"
                  >
                    <CheckIcon className="size-3" />
                    {skill}
                  </li>
                ))}
                {missingSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-dashed px-2 py-1 text-muted-foreground"
                  >
                    Thiếu {skill}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-3 gap-2 border-t pt-3">
                {boardColumns.map((column) => (
                  <div key={column.title} className="space-y-1.5">
                    <p className="text-xs text-muted-foreground">
                      {column.title}
                    </p>
                    <p className="truncate rounded-md border p-2 text-xs font-medium">
                      {column.company}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/40 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl space-y-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              Mọi thứ bạn cần cho một mùa ứng tuyển gọn gàng
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardHeader>
                    <feature.icon className="mb-2 size-5" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t px-4 py-16 sm:px-6">
          <ol className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl justify-between text-sm text-muted-foreground">
          <span>JobTrack AI</span>
          <Link href="/dashboard" className="hover:text-foreground">
            Mở bảng Kanban demo
          </Link>
        </div>
      </footer>
    </div>
  );
}
