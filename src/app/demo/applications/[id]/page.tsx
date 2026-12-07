import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationDetailView } from "@/components/ApplicationDetailView";
import { SAMPLE_APPLICATIONS } from "@/lib/sample-jobs";

export const metadata: Metadata = {
  title: "Phân tích JD — JobTrack AI",
  description: "Chi tiết đơn ứng tuyển và phân tích JD bằng AI.",
};

export function generateStaticParams() {
  return SAMPLE_APPLICATIONS.map((app) => ({ id: app.id }));
}

export default async function ApplicationDetailPage({
  params,
}: PageProps<"/demo/applications/[id]">) {
  const { id } = await params;
  const app = SAMPLE_APPLICATIONS.find((item) => item.id === id);
  if (!app) notFound();

  return <ApplicationDetailView app={app} activeTab="ai" />;
}
