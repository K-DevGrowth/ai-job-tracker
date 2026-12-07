import type { Metadata } from "next";
import { BoardView } from "@/components/BoardView";

export const metadata: Metadata = {
  title: "Bảng Kanban — JobTrack AI",
  description: "Theo dõi đơn ứng tuyển dạng bảng Kanban.",
};

export default function DemoKanbanPage() {
  return <BoardView mode="kanban" />;
}
