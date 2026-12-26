import { ExternalLinkIcon, MapPinIcon } from "lucide-react";
import { statusLabels, statusValues } from "../schema";
import type { getApplications } from "../queries";
import Link from "next/link";

type ApplicationBoardProps = {
  applications: Awaited<ReturnType<typeof getApplications>>;
};

export function ApplicationBoard({ applications }: ApplicationBoardProps) {
  return (
    <div className="flex items-start gap-3 overflow-x-auto pb-3">
      {statusValues.map((status) => {
        const columnApplications = applications.filter(
          (item) => item.status === status,
        );

        return (
          <section
            key={status}
            className="w-64 shrink-0 space-y-2 rounded-lg bg-muted/50 p-2"
          >
            <h2 className="flex items-center justify-between px-1 text-sm font-medium">
              {statusLabels[status]}
              <span className="text-muted-foreground">
                {columnApplications.length}
              </span>
            </h2>

            {columnApplications.length === 0 && (
              <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
                Chưa có đơn
              </p>
            )}

            {columnApplications.map((application) => (
              <article
                key={application.id}
                className="space-y-2 rounded-md border bg-card p-3"
              >
                <div>
                  <h3 className="text-sm font-medium">
                    <Link
                      href={`/dashboard/applications/${application.id}`}
                      className="hover:underline"
                    >
                      {application.company}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {application.role}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  {application.location && (
                    <span className="flex min-w-0 items-center gap-1">
                      <MapPinIcon className="size-3 shrink-0" />
                      <span className="truncate">{application.location}</span>
                    </span>
                  )}
                  {application.jobUrl && (
                    <a
                      href={application.jobUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto flex items-center gap-1 hover:text-foreground"
                    >
                      Xem tin
                      <ExternalLinkIcon className="size-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
        );
      })}
    </div>
  );
}
