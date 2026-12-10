import Link from "next/link";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckCircle2Icon,
  CpuIcon,
  FileTextIcon,
  KanbanIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TargetIcon,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <BriefcaseIcon className="w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900 text-base tracking-tight">
              JobTrack AI
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition"
            >
              Đăng nhập
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition"
            >
              Dùng thử Demo
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-white pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold">
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>Dành cho ứng viên</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.12]">
              Quản lý đơn ứng tuyển &amp; đọc nhanh JD bằng{" "}
              <span className="text-indigo-600">AI</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Thay thế file Excel rời rạc bằng bảng Kanban trực quan. Dán JD vào
              để AI tự trích xuất kỹ năng, tính điểm khớp với hồ sơ của bạn và
              soạn nháp Cover Letter trong vài giây.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-600/20 transition"
              >
                <span>Dùng thử tài khoản Demo</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold border border-slate-200 rounded-xl shadow-xs transition"
              >
                <span>Đăng nhập / Đăng ký</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2Icon className="w-4 h-4 text-emerald-500" />
                Không cần thẻ tín dụng
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-500" />
                Dữ liệu tách biệt theo tài khoản
              </span>
            </div>
          </div>

          {/* Right Product Preview Mockup */}
          <div className="lg:col-span-6">
            <div className="bg-slate-900 rounded-2xl p-2 sm:p-3 shadow-2xl border border-slate-800">
              <div className="flex items-center gap-1.5 px-2 pb-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[11px] text-slate-400 font-mono">
                  jobtrack-ai.vercel.app/dashboard
                </span>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 space-y-3.5">
                {/* Mini AI Match Card */}
                <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-xs">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
                        SV
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Frontend Developer Intern
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Shopee Vietnam • Indeed
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                      Khớp 70%
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                      ✓ React
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                      ✓ TypeScript
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                      ✓ Git
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold">
                      ✕ SQL
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                      − Docker
                    </span>
                  </div>
                  <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1.5">
                    Gợi ý AI: Bổ sung <strong>SQL</strong> &amp;{" "}
                    <strong>Docker</strong> để tăng tỷ lệ qua vòng CV.
                  </div>
                </div>

                {/* Mini Kanban Strip */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-blue-50/70 border border-blue-200/70 rounded-lg p-2.5">
                    <div className="text-[10px] font-bold uppercase text-blue-700 mb-1.5">
                      Đã nộp (2)
                    </div>
                    <div className="bg-white rounded-md p-2 border border-slate-200/80 text-[11px] font-semibold text-slate-800 truncate">
                      MoMo Intern
                    </div>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-200/70 rounded-lg p-2.5">
                    <div className="text-[10px] font-bold uppercase text-amber-700 mb-1.5">
                      Phỏng vấn (1)
                    </div>
                    <div className="bg-white rounded-md p-2 border border-slate-200/80 text-[11px] font-semibold text-slate-800 truncate">
                      Shopee VN
                    </div>
                  </div>
                  <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-lg p-2.5">
                    <div className="text-[10px] font-bold uppercase text-emerald-700 mb-1.5">
                      Offer (1)
                    </div>
                    <div className="bg-white rounded-md p-2 border border-slate-200/80 text-[11px] font-semibold text-slate-800 truncate">
                      KMS Tech
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="landing-features"
        className="py-14 sm:py-16 px-4 sm:px-6 bg-slate-50 border-y border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Mọi thứ bạn cần cho một mùa ứng tuyển gọn gàng
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Tập trung giải quyết đúng nỗi đau khi rải hàng chục CV mà không
              biết đơn nào đang ở đâu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <KanbanIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Bảng Kanban &amp; Lọc thông minh
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kéo thả trạng thái mượt mà, tự phát hiện các đơn nộp trên 14
                ngày chưa có phản hồi.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <CpuIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Trích xuất JD bằng AI
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dán JD dài vào, nhận lại ngay kỹ năng bắt buộc, ưu tiên, kinh
                nghiệm và mức lương theo schema Zod.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TargetIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Tính điểm khớp minh bạch
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                So khớp trực tiếp bằng code với hồ sơ kỹ năng của bạn để chỉ rõ
                phần đã có và phần còn thiếu.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <FileTextIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Cover Letter Streaming
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                AI viết nháp thư xin việc hiển thị chữ theo thời gian thực, cho
                phép sửa và lưu ngay trên đơn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="landing-how" className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-3.5">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                1
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Lưu tin &amp; dán JD
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Copy nội dung JD từ Indeed, TopCV hay LinkedIn vào ứng dụng
                  chỉ trong 10 giây.
                </p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                2
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Phân tích &amp; so khớp
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Xem ngay điểm khớp %, kỹ năng thiếu và bấm sinh bản nháp Cover
                  Letter cá nhân hóa.
                </p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                3
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Theo dõi đến khi nhận Offer
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Kéo thẻ sang Phỏng vấn, ghi lại lịch test, câu hỏi phỏng vấn
                  và hạn chót trên Timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-6 px-4 sm:px-6 border-t border-slate-200/80 bg-slate-50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>JobTrack AI</span>
          <Link
            href="/dashboard"
            className="font-semibold text-indigo-600 hover:text-indigo-800 transition"
          >
            Mở ngay bảng Kanban Demo →
          </Link>
        </div>
      </footer>
    </div>
  );
}
