import type { Metadata } from "next";
import { AuthView } from "@/components/AuthView";

export const metadata: Metadata = {
  title: "Đăng nhập — JobTrack AI",
  description: "Đăng nhập tài khoản JobTrack AI.",
};

export default function LoginPage() {
  return <AuthView mode="login" />;
}
