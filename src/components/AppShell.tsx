import Link from "next/link";
import type { ReactNode } from "react";
import {
  BriefcaseIcon,
  HomeIcon,
  KanbanIcon,
  LogOutIcon,
  PlusIcon,
  SparklesIcon,
  UserCheckIcon,
} from "@/components/Icons";
import {
  DEMO_AI_USAGE,
  DEMO_USER,
  SAMPLE_APPLICATIONS,
} from "@/lib/sample-jobs";

interface AppShellProps {
  activeNav: "board" | "profile";
  children: ReactNode;
}

export function AppShell({ activeNav, children }: AppShellProps) {
  const quotaPct = Math.min(
    100,
    Math.round((DEMO_AI_USAGE.used / DEMO_AI_USAGE.limit) * 100)
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f8fafc] text-slate-900">
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <BriefcaseIcon className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-900 text-sm">
              JobTrack AI
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/demo/new"
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition"
            >
              <PlusIcon className="w-3.5 h-3.5" /> Thêm đơn
            </Link>
          </div>
        </div>
        <nav
          aria-label="Điều hướng di động"
          className="px-4 pb-2.5 flex items-center gap-1.5 overflow-x-auto text-xs"
        >
          <Link
            href="/demo"
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition ${
              activeNav === "board"
                ? "bg-indigo-50 text-indigo-700 font-semibold"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Đơn ứng tuyển ({SAMPLE_APPLICATIONS.length})
          </Link>
          <Link
            href="/profile"
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition ${
              activeNav === "profile"
                ? "bg-indigo-50 text-indigo-700 font-semibold"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Hồ sơ &amp; Kỹ năng
          </Link>
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap transition"
          >
            Trang giới thiệu
          </Link>
          <Link
            href="/login"
            className="px-3 py-1.5 rounded-lg font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap transition"
          >
            Đăng nhập
          </Link>
        </nav>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-slate-200 flex-col sticky top-0 h-screen">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <BriefcaseIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-base leading-none">
                JobTrack AI
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Bản Demo Tương Tác
              </div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/demo"
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition ${
              activeNav === "board"
                ? "font-semibold bg-indigo-50 text-indigo-700"
                : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <KanbanIcon className="w-4 h-4" />
            <span>Đơn ứng tuyển</span>
            <span className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
              {SAMPLE_APPLICATIONS.length}
            </span>
          </Link>

          <Link
            href="/profile"
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition ${
              activeNav === "profile"
                ? "font-semibold bg-indigo-50 text-indigo-700"
                : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <UserCheckIcon className="w-4 h-4" />
            <span>Hồ sơ &amp; Kỹ năng</span>
          </Link>

          <Link
            href="/"
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <HomeIcon className="w-4 h-4" />
            <span>Trang giới thiệu (Hero)</span>
          </Link>

          <Link
            href="/login"
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <LogOutIcon className="w-4 h-4" />
            <span>Màn hình Đăng nhập</span>
          </Link>
        </nav>

        {/* AI Usage Quota Widget */}
        <div className="p-4 mx-3 mb-3 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
            <span className="flex items-center gap-1.5">
              <SparklesIcon className="w-3.5 h-3.5 text-indigo-600" />
              Hạn mức AI hôm nay
            </span>
            <span className="text-indigo-700">
              {DEMO_AI_USAGE.used} / {DEMO_AI_USAGE.limit}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full"
              style={{ width: `${quotaPct}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1.5">
            Bảng{" "}
            <code className="text-[10px] bg-white px-1 rounded border border-slate-200">
              ai_usage
            </code>{" "}
            giới hạn lượt gọi Gemini mỗi ngày.
          </p>
        </div>

        {/* User Account Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center shrink-0">
            {DEMO_USER.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-slate-900 truncate">
              {DEMO_USER.name}
            </div>
            <div className="text-xs text-slate-500 truncate">
              {DEMO_USER.email}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 flex flex-col">{children}</main>
    </div>
  );
}
