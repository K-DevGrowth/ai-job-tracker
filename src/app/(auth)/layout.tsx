import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const applicationStages = [
  { name: "Đã lưu", note: "Frontend Developer, công ty mẫu" },
  { name: "Đã nộp", note: "Gửi CV và cover letter" },
  { name: "Phỏng vấn", note: "Vòng kỹ thuật, thứ Năm" },
  { name: "Offer", note: "Bước tiếp theo của bạn" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <p className="text-lg font-semibold">Job Tracker</p>
        {/* Hành trình của một đơn ứng tuyển (dữ liệu minh họa) */}
        <ol className="max-w-sm">
          {applicationStages.map((stage, index) => {
            const isLastStage = index === applicationStages.length - 1;
            return (
              <li key={stage.name} className="relative pb-8 pl-8 last:pb-0">
                {!isLastStage && (
                  <span className="absolute top-4 left-[5px] h-full w-px bg-primary-foreground/30" />
                )}
                <span
                  className={`absolute top-1.5 left-0 size-3 rounded-full border border-primary-foreground ${
                    isLastStage ? "" : "bg-primary-foreground"
                  }`}
                />
                <p className="text-xl font-medium">{stage.name}</p>
                <p className="text-sm text-primary-foreground/70">
                  {stage.note}
                </p>
              </li>
            );
          })}
        </ol>
        <p className="text-sm text-primary-foreground/70">
          Mỗi đơn, một dòng thời gian.
        </p>
      </aside>
      <section className="relative flex items-center justify-center p-6 pt-20">
        <Link
          href="/"
          className="absolute top-6 left-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Về trang chủ
        </Link>
        {children}
      </section>
    </main>
  );
}
