import { useDraggable } from "@dnd-kit/react";
import { ExternalLinkIcon, GripVerticalIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";
import { ApplicationListItem } from "../queries";

export default function ApplicationCard({
  application,
}: {
  application: ApplicationListItem;
}) {
  const { ref, handleRef } = useDraggable({ id: application.id });

  return (
    <article ref={ref} className="space-y-2 rounded-md border bg-card p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium">
            <Link
              href={`/dashboard/applications/${application.id}`}
              prefetch={false}
              className="hover:underline"
            >
              {application.company}
            </Link>
          </h3>
          <p className="text-sm text-muted-foreground">{application.role}</p>
        </div>
        <button
          ref={handleRef}
          type="button"
          aria-label={`Kéo đơn ${application.company}`}
          className="cursor-grab touch-none text-muted-foreground"
        >
          <GripVerticalIcon className="size-4" />
        </button>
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
  );
}
