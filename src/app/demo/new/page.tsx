import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { ArrowLeftIcon, XIcon } from "@/components/Icons";
import { TODAY_STR } from "@/lib/sample-jobs";

export const metadata: Metadata = {
  title: "Thêm đơn mới — JobTrack AI",
  description: "Biểu mẫu thêm đơn ứng tuyển mới.",
};

export default function NewApplicationPage() {
  return (
    <AppShell activeNav="board">
      <section className="flex-1 p-4 sm:p-6 lg:p-8 max-w-3xl w-full mx-auto space-y-6">
        <Link
          href="/demo"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Quay lại danh sách</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h1 className="text-base font-bold text-slate-900">
              Thêm đơn ứng tuyển mới
            </h1>
            <Link
              href="/demo"
              aria-label="Đóng"
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <XIcon className="w-5 h-5" />
            </Link>
          </div>

          <form className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="new-company"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Tên công ty *
                </label>
                <input
                  id="new-company"
                  type="text"
                  placeholder="VD: Grab Vietnam"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="new-role"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Chức danh / Vị trí *
                </label>
                <input
                  id="new-role"
                  type="text"
                  placeholder="VD: Frontend Engineer Intern"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="new-status"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Trạng thái
                </label>
                <select
                  id="new-status"
                  defaultValue="Đã lưu"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                >
                  <option value="Đã lưu">Đã lưu</option>
                  <option value="Đã nộp">Đã nộp</option>
                  <option value="Phỏng vấn">Phỏng vấn</option>
                  <option value="Offer">Offer</option>
                  <option value="Bị từ chối">Bị từ chối</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="new-source"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Nguồn tin
                </label>
                <select
                  id="new-source"
                  defaultValue="Indeed"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                >
                  <option value="Indeed">Indeed</option>
                  <option value="TopCV">TopCV</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="ITviec">ITviec</option>
                  <option value="Khác">Khác</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="new-date"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Ngày nộp / lưu
                </label>
                <input
                  id="new-date"
                  type="date"
                  defaultValue={TODAY_STR}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="new-link"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Link tin tuyển dụng
              </label>
              <input
                id="new-link"
                type="url"
                placeholder="https://vn.indeed.com/viewjob?jk=..."
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="new-jd"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Nội dung JD (dán vào để AI trích xuất kỹ năng)
              </label>
              <textarea
                id="new-jd"
                rows={5}
                placeholder="Dán mô tả công việc (Job Description) tại đây..."
                className="w-full p-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <Link
                href="/demo"
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                Hủy
              </Link>
              <Link
                href="/demo"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition"
              >
                Lưu đơn ứng tuyển
              </Link>
            </div>
          </form>
        </div>
      </section>
    </AppShell>
  );
}
