import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationDetailView } from "@/components/ApplicationDetailView";
import { SAMPLE_APPLICATIONS } from "@/lib/sample-jobs";

export const metadata: Metadata = {
  title: "Cover Letter AI — JobTrack AI",
  description: "Soạn bản nháp Cover Letter bằng AI.",
};

export function generateStaticParams() {
  return SAMPLE_APPLICATIONS.map((app) => ({ id: app.id }));
}

export default async function ApplicationCoverLetterPage({
  params,
}: PageProps<"/demo/applications/[id]/cover-letter">) {
  const { id } = await params;
  const app = SAMPLE_APPLICATIONS.find((item) => item.id === id);
  if (!app) notFound();

  return <ApplicationDetailView app={app} activeTab="cover" />;
}
