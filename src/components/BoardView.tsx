import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import {
  ClockAlertIcon,
  Columns3Icon,
  GlobeIcon,
  ListIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
} from "@/components/Icons";
import {
  computeMatchScore,
  daysSince,
  getInitials,
  isStaleApplication,
  SAMPLE_APPLICATIONS,
  STATUS_META,
  STATUSES,
} from "@/lib/sample-jobs";

interface BoardViewProps {
  mode: "kanban" | "list";
}

export function BoardView({ mode }: BoardViewProps) {
  const total = SAMPLE_APPLICATIONS.length;
  const interviews = SAMPLE_APPLICATIONS.filter(
    (a) => a.status === "Phỏng vấn"
  ).length;
  const offers = SAMPLE_APPLICATIONS.filter(
    (a) => a.status === "Offer"
  ).length;
  const analyzedScores = SAMPLE_APPLICATIONS.map((a) =>
    computeMatchScore(a.aiAnalysis)
  )
    .filter((m): m is NonNullable<typeof m> => m !== null)
    .map((m) => m.score);
  const avgMatch = analyzedScores.length
    ? Math.round(
        analyzedScores.reduce((s, v) => s + v, 0) / analyzedScores.length
      )
    : 0;

  return (
    <AppShell activeNav="board">
      <section className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Theo dõi đơn ứng tuyển
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Kéo thả thẻ giữa các cột hoặc bấm vào từng đơn để phân tích JD
              &amp; sinh Cover Letter bằng AI.
            </p>
          </div>
          <Link
            href="/demo/new"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition shrink-0"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Thêm đơn mới</span>
          </Link>
        </div>

        {/* KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-medium text-slate-500">
              Tổng số đơn
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {total}
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-medium text-slate-500">
              Đang phỏng vấn
            </div>
            <div className="text-2xl font-bold text-amber-600 mt-1">
              {interviews}
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-medium text-slate-500">Nhận Offer</div>
            <div className="text-2xl font-bold text-emerald-600 mt-1">
              {offers}
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-medium text-slate-500">
              Điểm khớp TB
            </div>
            <div className="text-2xl font-bold text-indigo-600 mt-1">
              {analyzedScores.length ? `${avgMatch}%` : "--"}
            </div>
          </div>
        </div>

        {/* Toolbar: Search, Filters, View Mode */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col gap-3">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                readOnly
                placeholder="Tìm theo tên công ty hoặc vị trí..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
              />
            </div>

            {/* Status Filter */}
            <select
              aria-label="Lọc theo trạng thái"
              defaultValue="ALL"
              className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:bg-white focus:border-indigo-500"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="Đã lưu">Đã lưu</option>
              <option value="Đã nộp">Đã nộp</option>
              <option value="Phỏng vấn">Phỏng vấn</option>
              <option value="Offer">Offer</option>
              <option value="Bị từ chối">Bị từ chối</option>
            </select>

            {/* Source Filter */}
            <select
              aria-label="Lọc theo nguồn"
              defaultValue="ALL"
              className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:bg-white focus:border-indigo-500"
            >
              <option value="ALL">Tất cả nguồn</option>
              <option value="Indeed">Indeed</option>
              <option value="TopCV">TopCV</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="ITviec">ITviec</option>
              <option value="Khác">Khác</option>
            </select>

            {/* View Toggle */}
            <div className="inline-flex p-1 bg-slate-100 rounded-xl shrink-0 self-start md:self-auto">
              <Link
                href="/demo"
                className={`px-3 py-1.5 text-xs rounded-lg flex items-center gap-1.5 transition ${
                  mode === "kanban"
                    ? "font-semibold bg-white text-slate-900 shadow-xs"
                    : "font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                <Columns3Icon className="w-3.5 h-3.5" /> Kanban
              </Link>
              <Link
                href="/demo/list"
                className={`px-3 py-1.5 text-xs rounded-lg flex items-center gap-1.5 transition ${
                  mode === "list"
                    ? "font-semibold bg-white text-slate-900 shadow-xs"
                    : "font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                <ListIcon className="w-3.5 h-3.5" /> Danh sách
              </Link>
            </div>
          </div>

          {/* Smart Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
            <span className="text-xs font-medium text-slate-500">
              Lọc nhanh:
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full border border-slate-200 bg-white text-slate-700 flex items-center gap-1.5">
              <ClockAlertIcon className="w-3.5 h-3.5 text-amber-500" />
              <span>Nộp &gt; 14 ngày chưa phản hồi</span>
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full border border-slate-200 bg-white text-slate-700 flex items-center gap-1.5">
              <SparklesIcon className="w-3.5 h-3.5 text-indigo-500" />
              <span>Chưa phân tích AI</span>
            </span>
          </div>
        </div>

        {/* KANBAN MODE */}
        {mode === "kanban" && (
          <div className="flex gap-4 overflow-x-auto pb-4 kanban-scroll items-start">
            {STATUSES.map((status) => {
              const colApps = SAMPLE_APPLICATIONS.filter(
                (a) => a.status === status
              );
              const meta = STATUS_META[status];

              return (
                <div
                  key={status}
                  className={`w-72 shrink-0 rounded-2xl border border-slate-200/80 ${meta.colBg} p-3`}
                >
                  <div className="flex items-center justify-between px-1 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${meta.dot}`}
                      />
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        {status}
                      </h2>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200/80">
                      {colApps.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 min-h-[120px]">
                    {colApps.length > 0 ? (
                      colApps.map((app) => {
                        const match = computeMatchScore(app.aiAnalysis);
                        const stale = isStaleApplication(app);
                        const days = daysSince(app.appliedDate);

                        return (
                          <Link
                            key={app.id}
                            href={`/demo/applications/${app.id}`}
                            className="block bg-white p-3.5 rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 transition group"
                          >
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                                  {getInitials(app.company)}
                                </div>
                                <span className="text-xs font-semibold text-slate-600 truncate">
                                  {app.company}
                                </span>
                              </div>
                              {match !== null ? (
                                <span
                                  className={`whitespace-nowrap shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                    match.score >= 75
                                      ? "bg-emerald-50 text-emerald-700"
                                      : match.score >= 50
                                        ? "bg-indigo-50 text-indigo-700"
                                        : "bg-rose-50 text-rose-700"
                                  }`}
                                >
                                  Khớp {match.score}%
                                </span>
                              ) : (
                                <span className="whitespace-nowrap shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                                  Chưa chạy AI
                                </span>
                              )}
                            </div>

                            <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition leading-snug mb-2.5">
                              {app.role}
                            </div>

                            {stale && (
                              <div className="mb-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                <ClockAlertIcon className="w-3 h-3" /> {days}{" "}
                                ngày chưa phản hồi
                              </div>
                            )}

                            <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 text-[11px] text-slate-500">
                              <span className="flex items-center gap-1">
                                <GlobeIcon className="w-3 h-3" /> {app.source}
                              </span>
                              <span
                                className={`text-[11px] font-medium border rounded-md px-1.5 py-0.5 ${meta.badge}`}
                              >
                                {app.status}
                              </span>
                            </div>
                          </Link>
                        );
                      })
                    ) : (
                      <div className="py-8 px-3 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-white/50">
                        Chưa có đơn nào
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* LIST MODE */}
        {mode === "list" && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Công ty &amp; Vị trí</th>
                    <th className="py-3.5 px-4">Trạng thái</th>
                    <th className="py-3.5 px-4">Độ khớp AI</th>
                    <th className="py-3.5 px-4">Nguồn</th>
                    <th className="py-3.5 px-4">Ngày nộp</th>
                    <th className="py-3.5 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {SAMPLE_APPLICATIONS.map((app) => {
                    const match = computeMatchScore(app.aiAnalysis);
                    const meta = STATUS_META[app.status];
                    const stale = isStaleApplication(app);

                    return (
                      <tr
                        key={app.id}
                        className="hover:bg-slate-50/80 transition"
                      >
                        <td className="py-3.5 px-4">
                          <Link
                            href={`/demo/applications/${app.id}`}
                            className="font-semibold text-slate-900 hover:text-indigo-700"
                          >
                            {app.role}
                          </Link>
                          <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                            <span>{app.company}</span>
                            {stale && (
                              <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded text-[11px] font-medium">
                                &gt; 14 ngày
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${meta.badge}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${meta.dot}`}
                            />
                            {app.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          {match !== null ? (
                            <span
                              className={`font-bold ${
                                match.score >= 75
                                  ? "text-emerald-600"
                                  : match.score >= 50
                                    ? "text-indigo-600"
                                    : "text-rose-600"
                              }`}
                            >
                              {match.score}%
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">
                              Chưa chạy AI
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {app.source}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {app.appliedDate}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <Link
                            href={`/demo/applications/${app.id}`}
                            className="inline-block px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
                          >
                            Chi tiết
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </AppShell>
  );
}
