import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "JobTrack AI — Quản lý Đơn Ứng Tuyển & Phân Tích JD",
  description:
    "Thay thế file Excel rời rạc bằng bảng Kanban trực quan. Dán JD vào để AI tự trích xuất kỹ năng, tính điểm khớp với hồ sơ của bạn và soạn nháp Cover Letter.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`h-full antialiased ${inter.variable}`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
