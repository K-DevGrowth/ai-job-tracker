import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { XIcon } from "@/components/Icons";
import { DEMO_AI_USAGE, DEMO_PROFILE } from "@/lib/sample-jobs";

export const metadata: Metadata = {
  title: "Hồ sơ & Kỹ năng — JobTrack AI",
  description: "Quản lý hồ sơ cá nhân, kỹ năng và hạn mức AI.",
};

export default function ProfilePage() {
  return (
    <AppShell activeNav="profile">
      <section className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl w-full mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Hồ sơ cá nhân &amp; Kỹ năng
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Nhập kỹ năng một lần duy nhất. App sẽ tự động tính lại điểm khớp
            cho toàn bộ đơn ứng tuyển khi bạn thay đổi kỹ năng.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-6">
          {/* Skills Section */}
          <div>
            <div className="block text-sm font-bold text-slate-900 mb-2">
              Kỹ năng của bạn ({DEMO_PROFILE.skills.length})
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {DEMO_PROFILE.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200"
                >
                  {skill}
                  <span
                    className="text-indigo-400"
                    aria-hidden="true"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                  </span>
                </span>
              ))}
            </div>

            <form className="flex gap-2 max-w-md">
              <input
                type="text"
                placeholder="Thêm kỹ năng (VD: Docker, SQL, Next.js)..."
                className="flex-1 px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
              <button
                type="button"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition shrink-0"
              >
                Thêm
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-500 mr-1">
                Gợi ý nhanh (bấm để thêm):
              </span>
              {DEMO_PROFILE.quickSuggestions.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-lg"
                >
                  + {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <label
              htmlFor="profile-summary"
              className="block text-sm font-bold text-slate-900 mb-1.5"
            >
              Tóm tắt bản thân (dùng cho AI viết Cover Letter)
            </label>
            <textarea
              id="profile-summary"
              rows={4}
              defaultValue={DEMO_PROFILE.summary}
              className="w-full p-3.5 text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
            />
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition"
              >
                Lưu hồ sơ
              </button>
            </div>
          </div>
        </div>

        {/* AI Usage Control */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Quản lý hạn mức AI (
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                ai_usage
              </code>
              )
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Hiện tại bạn đã dùng{" "}
              <strong className="text-slate-800">
                {DEMO_AI_USAGE.used} / {DEMO_AI_USAGE.limit}
              </strong>{" "}
              lượt hôm nay. Bạn có thể bấm nút bên cạnh để thử trạng thái hết
              hạn mức hoặc reset lại.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              className="px-3.5 py-2 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl transition"
            >
              Thử hết lượt (10/10)
            </button>
            <button
              type="button"
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
            >
              Reset về 0/10
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
