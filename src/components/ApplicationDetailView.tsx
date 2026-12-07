import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import {
  AlignLeftIcon,
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  CopyIcon,
  CpuIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GitCommitHorizontalIcon,
  GlobeIcon,
  InfoIcon,
  LightbulbIcon,
  MinusIcon,
  SaveIcon,
  SparklesIcon,
  Trash2Icon,
  Wand2Icon,
  XIcon,
} from "@/components/Icons";
import {
  computeMatchScore,
  DEMO_PROFILE,
  EVENT_TYPE_COLORS,
  getInitials,
  type JobApplication,
  TODAY_STR,
} from "@/lib/sample-jobs";

interface ApplicationDetailViewProps {
  app: JobApplication;
  activeTab: "ai" | "cover" | "timeline" | "jd";
}

export function ApplicationDetailView({
  app,
  activeTab,
}: ApplicationDetailViewProps) {
  const match = computeMatchScore(app.aiAnalysis);
  const userSkillSet = new Set(
    DEMO_PROFILE.skills.map((s) => s.trim().toLowerCase())
  );
  const allMissing = match
    ? [...match.reqMissing, ...match.prefMissing]
    : [];
  const sortedEvents = [...app.events].sort((a, b) =>
    b.date.localeCompare(a.date)
  );
  const baseHref = `/demo/applications/${app.id}`;

  return (
    <AppShell activeNav="board">
      <section className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
        {/* Back & Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Quay lại danh sách</span>
          </Link>
          <div className="flex items-center gap-2">
            <select
              aria-label="Trạng thái đơn"
              defaultValue={app.status}
              className="px-3 py-1.5 text-sm font-semibold rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Đã lưu">Đã lưu</option>
              <option value="Đã nộp">Đã nộp</option>
              <option value="Phỏng vấn">Phỏng vấn</option>
              <option value="Offer">Offer</option>
              <option value="Bị từ chối">Bị từ chối</option>
            </select>
            <button
              type="button"
              className="px-3 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-xl transition flex items-center gap-1.5"
            >
              <Trash2Icon className="w-4 h-4" />
              <span className="hidden sm:inline">Xóa đơn</span>
            </button>
          </div>
        </div>

        {/* Detail Hero Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 font-bold text-lg flex items-center justify-center shrink-0">
              {getInitials(app.company)}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{app.role}</h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 mt-1">
                <span className="font-semibold text-slate-800">
                  {app.company}
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1">
                  <GlobeIcon className="w-3.5 h-3.5 text-slate-400" />
                  {app.source}
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1">
                  <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                  {app.appliedDate}
                </span>
              </div>
              {app.link && (
                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 mt-2"
                >
                  <span>Mở tin tuyển dụng gốc</span>
                  <ExternalLinkIcon className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* Match Score Badge */}
          <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-200/70 self-start sm:self-center">
            <div className="text-right">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Độ khớp hồ sơ
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {match && app.aiAnalysis
                  ? `Có ${match.reqMatched.length}/${app.aiAnalysis.requiredSkills.length} kỹ năng chính`
                  : "Chưa phân tích"}
              </div>
            </div>
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-base border-4 bg-white ${
                match === null
                  ? "border-slate-200 text-slate-400"
                  : match.score >= 75
                    ? "border-emerald-500 text-emerald-700"
                    : match.score >= 50
                      ? "border-indigo-500 text-indigo-700"
                      : "border-rose-500 text-rose-700"
              }`}
            >
              {match !== null ? `${match.score}%` : "--"}
            </div>
          </div>
        </div>

        {/* Detail Sub-Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-px">
          <Link
            href={baseHref}
            className={`px-4 py-2.5 text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
              activeTab === "ai"
                ? "font-semibold border-indigo-600 text-indigo-700"
                : "font-medium border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <SparklesIcon className="w-4 h-4" /> Phân tích JD &amp; Độ khớp
          </Link>
          <Link
            href={`${baseHref}/cover-letter`}
            className={`px-4 py-2.5 text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
              activeTab === "cover"
                ? "font-semibold border-indigo-600 text-indigo-700"
                : "font-medium border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <FileTextIcon className="w-4 h-4" /> Cover Letter AI
          </Link>
          <Link
            href={`${baseHref}/timeline`}
            className={`px-4 py-2.5 text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
              activeTab === "timeline"
                ? "font-semibold border-indigo-600 text-indigo-700"
                : "font-medium border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <GitCommitHorizontalIcon className="w-4 h-4" /> Timeline sự kiện
            <span className="text-xs px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
              {app.events.length}
            </span>
          </Link>
          <Link
            href={`${baseHref}/jd`}
            className={`px-4 py-2.5 text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
              activeTab === "jd"
                ? "font-semibold border-indigo-600 text-indigo-700"
                : "font-medium border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <AlignLeftIcon className="w-4 h-4" /> Nội dung JD gốc
          </Link>
        </div>

        {/* SUB-TAB 1: AI JD ANALYSIS */}
        {activeTab === "ai" && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <span>Trích xuất có cấu trúc (Structured Output)</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                      Zod Schema
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    So sánh trực tiếp kỹ năng trong JD với{" "}
                    <Link
                      href="/profile"
                      className="text-indigo-600 underline hover:text-indigo-800"
                    >
                      Hồ sơ của bạn
                    </Link>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition"
                >
                  <SparklesIcon className="w-4 h-4" />
                  <span>
                    {app.aiAnalysis ? "Phân tích lại JD" : "Phân tích JD bằng AI"}
                  </span>
                </button>
              </div>

              {!app.aiAnalysis || !match ? (
                <div className="text-center py-10 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                    <CpuIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Đơn này chưa được phân tích bằng AI
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                    Bấm &quot;Phân tích JD bằng AI&quot; để trích xuất kỹ năng
                    bắt buộc, kỹ năng ưu tiên, yêu cầu kinh nghiệm và tính điểm
                    khớp với hồ sơ của bạn.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Gap Callout */}
                  {allMissing.length > 0 ? (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-sm text-amber-900 flex items-start gap-3">
                      <LightbulbIcon className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>
                          Khớp {match.score}% với hồ sơ của bạn.
                        </strong>{" "}
                        Bạn đang thiếu:{" "}
                        <strong>{allMissing.join(", ")}</strong>. Hãy cân nhắc
                        bổ sung vào CV hoặc học thêm trước khi phỏng vấn.
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200/80 text-sm text-emerald-900 flex items-start gap-3">
                      <LightbulbIcon className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Tuyệt vời! Khớp {match.score}%</strong> — Hồ
                        sơ của bạn đã đáp ứng đầy đủ các kỹ năng mà JD yêu cầu.
                      </div>
                    </div>
                  )}

                  {/* Meta Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-xs text-slate-500">
                        Yêu cầu kinh nghiệm
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mt-1">
                        {app.aiAnalysis.experience || "Không đề cập"}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-xs text-slate-500">
                        Mức lương (nếu có)
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mt-1">
                        {app.aiAnalysis.salary || "Thỏa thuận"}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-xs text-slate-500">
                        Model &amp; Thời điểm
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mt-1">
                        {app.aiAnalysis.model} • {app.aiAnalysis.analyzedAt}
                      </div>
                    </div>
                  </div>

                  {/* Skills Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200/80">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
                        <span>Kỹ năng bắt buộc (trọng số 75%)</span>
                        <span className="text-indigo-600 font-semibold">
                          {match.reqMatched.length}/
                          {app.aiAnalysis.requiredSkills.length} đã có
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {app.aiAnalysis.requiredSkills.map((skill) => {
                          const has = userSkillSet.has(
                            skill.trim().toLowerCase()
                          );
                          return has ? (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"
                            >
                              <CheckIcon className="w-3 h-3" />
                              {skill}
                            </span>
                          ) : (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200"
                            >
                              <XIcon className="w-3 h-3" />
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200/80">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
                        <span>Kỹ năng ưu tiên (trọng số 25%)</span>
                        <span className="text-indigo-600 font-semibold">
                          {match.prefMatched.length}/
                          {app.aiAnalysis.preferredSkills.length} đã có
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {app.aiAnalysis.preferredSkills.length > 0 ? (
                          app.aiAnalysis.preferredSkills.map((skill) => {
                            const has = userSkillSet.has(
                              skill.trim().toLowerCase()
                            );
                            return has ? (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"
                              >
                                <CheckIcon className="w-3 h-3" />
                                {skill}
                              </span>
                            ) : (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200"
                              >
                                <MinusIcon className="w-3 h-3" />
                                {skill}
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-xs text-slate-400">
                            JD không ghi kỹ năng ưu tiên
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Keywords */}
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Từ khóa chính (ATS Keywords)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {app.aiAnalysis.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"
                        >
                          #{keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SUB-TAB 2: COVER LETTER */}
        {activeTab === "cover" && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Soạn Cover Letter (Streaming)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    AI tự động kết hợp yêu cầu trong JD với kỹ năng &amp; giới
                    thiệu bản thân từ hồ sơ của bạn.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition"
                  >
                    <Wand2Icon className="w-4 h-4" />
                    <span>
                      {app.coverLetter
                        ? "Tạo lại Cover Letter"
                        : "Sinh Cover Letter"}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium border border-slate-200 rounded-xl transition"
                  >
                    <CopyIcon className="w-4 h-4" /> Sao chép
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition"
                  >
                    <SaveIcon className="w-4 h-4" /> Lưu bản nháp
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-800 flex items-center gap-2">
                <InfoIcon className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>Lưu ý:</strong> Nội dung do AI sinh chỉ là bản nháp.
                  Bạn cần đọc kỹ và chỉnh sửa lại giọng văn, số liệu thực tế
                  trước khi gửi nhà tuyển dụng.
                </span>
              </div>

              <textarea
                aria-label="Nội dung Cover Letter"
                rows={12}
                defaultValue={app.coverLetter}
                placeholder="Bấm 'Sinh Cover Letter' để AI viết nháp dạng streaming, hoặc tự nhập thư xin việc của bạn tại đây..."
                className="w-full p-4 text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          </div>
        )}

        {/* SUB-TAB 3: TIMELINE EVENTS */}
        {activeTab === "timeline" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Add Event Form */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs h-fit">
              <h2 className="text-sm font-bold text-slate-900 mb-4">
                Thêm sự kiện mới
              </h2>
              <form className="space-y-3.5">
                <div>
                  <label
                    htmlFor="event-type"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Loại sự kiện
                  </label>
                  <select
                    id="event-type"
                    defaultValue="Phỏng vấn"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Phỏng vấn">Phỏng vấn</option>
                    <option value="Bài test">Bài test / Coding Test</option>
                    <option value="Deadline">Deadline</option>
                    <option value="Offer">Offer</option>
                    <option value="Ghi chú">Ghi chú</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Ngày diễn ra
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    defaultValue={TODAY_STR}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="event-note"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Ghi chú chi tiết
                  </label>
                  <textarea
                    id="event-note"
                    rows={3}
                    placeholder="VD: Phỏng vấn kỹ thuật vòng 1 thứ Ba 14:00 với anh Tech Lead, ôn lại SQL & React hooks..."
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <button
                  type="button"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition"
                >
                  + Thêm vào Timeline
                </button>
              </form>
            </div>

            {/* Timeline List */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
              <h2 className="text-sm font-bold text-slate-900 mb-5">
                Diễn biến đơn ứng tuyển
              </h2>
              {sortedEvents.length === 0 ? (
                <div className="text-sm text-slate-400 py-8 text-center">
                  Chưa có sự kiện nào được ghi lại.
                </div>
              ) : (
                <div className="space-y-4">
                  {sortedEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex gap-3.5 items-start p-3.5 rounded-xl bg-slate-50 border border-slate-200/70"
                    >
                      <div
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 ${EVENT_TYPE_COLORS[ev.type]}`}
                      >
                        {ev.type}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-500">
                          {ev.date}
                        </div>
                        <p className="text-sm text-slate-800 mt-1 leading-relaxed">
                          {ev.note}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Xóa sự kiện"
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SUB-TAB 4: RAW JD */}
        {activeTab === "jd" && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Nội dung Job Description gốc
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bạn có thể dán JD thật hoặc thử dán chuỗi rác để kiểm tra
                  cách app xử lý lỗi ở tab Phân tích AI.
                </p>
              </div>
              <button
                type="button"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition shrink-0"
              >
                Lưu nội dung JD
              </button>
            </div>
            <textarea
              aria-label="Nội dung Job Description gốc"
              rows={12}
              defaultValue={app.jd}
              className="w-full p-4 text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
            />
          </div>
        )}
      </section>
    </AppShell>
  );
}
