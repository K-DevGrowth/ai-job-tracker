import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationDetailView } from "@/components/ApplicationDetailView";
import { SAMPLE_APPLICATIONS } from "@/lib/sample-jobs";

export const metadata: Metadata = {
  title: "Timeline sự kiện — JobTrack AI",
  description: "Theo dõi diễn biến và lịch hẹn đơn ứng tuyển.",
};

export function generateStaticParams() {
  return SAMPLE_APPLICATIONS.map((app) => ({ id: app.id }));
}

export default async function ApplicationTimelinePage({
  params,
}: PageProps<"/demo/applications/[id]/timeline">) {
  const { id } = await params;
  const app = SAMPLE_APPLICATIONS.find((item) => item.id === id);
  if (!app) notFound();

  return <ApplicationDetailView app={app} activeTab="timeline" />;
}
