import { useDroppable } from "@dnd-kit/react";
import type { ApplicationListItem } from "../queries";
import { type ApplicationStatus, statusLabels } from "../schema";
import ApplicationCard from "./application-card";
import { cn } from "cn";

type BoardColumnProps = {
  status: ApplicationStatus;
  columnApplications: ApplicationListItem[];
};

export default function BoardColumn({
  status,
  columnApplications,
}: BoardColumnProps) {
  const { ref, isDropTarget } = useDroppable({ id: status });

  return (
    <section
      ref={ref}
      className={cn(
        "w-64 shrink-0 space-y-2 rounded-lg bg-muted/50 p-2 ring-2 ring-inset ring-transparent transition-colors",
        isDropTarget && "bg-muted ring-ring",
      )}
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
        <ApplicationCard key={application.id} application={application} />
      ))}
    </section>
  );
}
