import type { Metadata } from "next";
import { AuthView } from "@/components/AuthView";

export const metadata: Metadata = {
  title: "Đăng ký — JobTrack AI",
  description: "Tạo tài khoản JobTrack AI mới.",
};

export default function SignupPage() {
  return <AuthView mode="signup" />;
}
