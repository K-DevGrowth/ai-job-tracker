import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationDetailView } from "@/components/ApplicationDetailView";
import { SAMPLE_APPLICATIONS } from "@/lib/sample-jobs";

export const metadata: Metadata = {
  title: "Nội dung JD gốc — JobTrack AI",
  description: "Nội dung mô tả công việc gốc của đơn ứng tuyển.",
};

export function generateStaticParams() {
  return SAMPLE_APPLICATIONS.map((app) => ({ id: app.id }));
}

export default async function ApplicationJdPage({
  params,
}: PageProps<"/demo/applications/[id]/jd">) {
  const { id } = await params;
  const app = SAMPLE_APPLICATIONS.find((item) => item.id === id);
  if (!app) notFound();

  return <ApplicationDetailView app={app} activeTab="jd" />;
}
