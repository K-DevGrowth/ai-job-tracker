"use client";

import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BriefcaseIcon,
} from "@/components/Icons";
import { authClient, signInGoogle } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface AuthViewProps {
  mode: "login" | "signup";
}

export function AuthView({ mode }: AuthViewProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);
    setError(null);

    try {
      let result;
      if (isSignup) {
        result = await authClient.signUp.email({
          email: formData.get("email") as string,
          password: formData.get("password") as string,
          name: formData.get("name") as string,
        });
      } else {
        result = await authClient.signIn.email({
          email: formData.get("email") as string,
          password: formData.get("password") as string,
        });
      }

      if (error) {
        setError((result?.error && result.error.message) ?? "Error");
        return;
      }
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 px-4 py-8">
      <div className="w-full max-w-md space-y-4">
        {/* Top Back to Homepage Bar */}
        <div className="flex items-center justify-between px-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 bg-white/80 hover:bg-white border border-slate-200/80 px-3 py-1.5 rounded-full shadow-2xs transition"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Quay lại trang chủ</span>
          </Link>

          <Link
            href="/demo"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition"
          >
            Xem bản Demo →
          </Link>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Link
                href="/"
                className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0 hover:bg-indigo-700 transition"
              >
                <BriefcaseIcon className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">
                  {isSignup
                    ? "Tạo tài khoản JobTrack AI"
                    : "Đăng nhập JobTrack AI"}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isSignup
                    ? "Bắt đầu theo dõi đơn ứng tuyển & phân tích JD thông minh"
                    : "Quản lý đơn ứng tuyển & phân tích JD thông minh"}
                </p>
              </div>
            </div>

            {/* Tabs: Đăng nhập / Đăng ký */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl mb-6">
              <Link
                href="/login"
                className={`py-2 text-sm text-center rounded-lg transition ${
                  !isSignup
                    ? "font-semibold bg-white text-slate-900 shadow-xs"
                    : "font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                Đăng nhập
              </Link>
              <Link
                href="/signup"
                className={`py-2 text-sm text-center rounded-lg transition ${
                  isSignup
                    ? "font-semibold bg-white text-slate-900 shadow-xs"
                    : "font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                Đăng ký
              </Link>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {isSignup && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    name="name"
                    defaultValue=""
                    placeholder="Nguyễn Minh Anh"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  placeholder="ban@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Mật khẩu
                </label>
                <input
                  id="auth-password"
                  name="password"
                  type="password"
                  placeholder="Tối thiểu 8 ký tự"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500 text-white text-sm font-semibold rounded-xl shadow-sm shadow-indigo-600/20 transition flex items-center justify-center gap-2"
              >
                <span>
                  {isSignup
                    ? loading
                      ? "Đang tạo..."
                      : "Tạo tài khoản mới"
                    : "Đăng nhập bằng Email"}
                </span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2.5 bg-white text-slate-400">
                  hoặc tiếp tục với
                </span>
              </div>
            </div>

            <button
              onClick={signInGoogle}
              className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium border border-slate-200 rounded-xl transition flex items-center justify-center gap-2.5 shadow-2xs"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.615 24 12.255 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.64 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              <span>Tiếp tục với Google (Better Auth)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
