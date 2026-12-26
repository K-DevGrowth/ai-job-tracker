import Link from "next/link";
import ApplicationForm from "@/features/applications/components/application-form";
import { Suspense } from "react";
import { getApplicationById } from "@/features/applications/queries";
import { notFound } from "next/navigation";

export default function EditApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Quay lại
      </Link>
      <h1 className="text-2xl font-semibold tracking-tight">
        Sửa đơn ứng tuyển
      </h1>
      <Suspense
        fallback={<div className="text-muted-foreground">Đang tải...</div>}
      >
        <EditApplication params={params} />
      </Suspense>
    </div>
  );
}

async function EditApplication({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = await getApplicationById(id);
  if (!application) notFound();

  return <ApplicationForm application={application} />;
}
