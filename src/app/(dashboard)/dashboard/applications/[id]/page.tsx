import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteApplicationButton } from "@/features/applications/components/delete-application-button";
import { getApplicationById } from "@/features/applications/queries";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { statusLabels } from "@/features/applications/schema";

export default function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Quay lại
      </Link>

      <Suspense fallback={<p className="text-muted-foreground">Đang tải…</p>}>
        <ApplicationDetail params={params} />
      </Suspense>
    </div>
  );
}

async function ApplicationDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = await getApplicationById(id);
  if (!application) notFound();

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            {application.role}
          </h1>
          <p className="text-muted-foreground">{application.company}</p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/dashboard/applications/${application.id}/edit`}
            className={buttonVariants({ variant: "outline" })}
          >
            Sửa
          </Link>
          <DeleteApplicationButton id={application.id} />
        </div>
      </div>

      <Card>
        <CardContent>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Trạng thái</dt>
              <dd>{statusLabels[application.status]}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Ngày nộp</dt>
              <dd>
                {application.appliedAt?.toLocaleDateString("vi-VN", {
                  timeZone: "Asia/Ho_Chi_Minh",
                }) ?? "Chưa nộp"}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Địa điểm</dt>
              <dd>{application.location}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Tin tuyển dụng</dt>
              <dd>
                {application.jobUrl ? (
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    Mở liên kết
                  </a>
                ) : (
                  ""
                )}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mô tả công việc</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{application.jdText}</p>
        </CardContent>
      </Card>
    </>
  );
}
