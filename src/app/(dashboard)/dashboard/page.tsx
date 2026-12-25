import { buttonVariants } from "@/components/ui/button";
import { ApplicationBoard } from "@/features/applications/components/application-board";
import { getApplications } from "@/features/applications/queries";
import { requireUser } from "@/lib/session";
import Link from "next/link";
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Đơn ứng tuyển</h1>
        <Link href="/dashboard/applications/new" className={buttonVariants()}>
          Thêm đơn
        </Link>
      </div>
      <Suspense fallback={<p className="text-muted-foreground">Đang tải…</p>}>
        <ApplicationList />
      </Suspense>
    </div>
  );
}

async function ApplicationList() {
  const user = await requireUser();
  const applications = await getApplications(user.id);

  return <ApplicationBoard applications={applications} />;
}
