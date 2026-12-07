import type { Metadata } from "next";
import { BoardView } from "@/components/BoardView";

export const metadata: Metadata = {
  title: "Danh sách đơn — JobTrack AI",
  description: "Theo dõi đơn ứng tuyển dạng danh sách.",
};

export default function DemoListPage() {
  return <BoardView mode="list" />;
}
