"use client";

import { DragDropProvider } from "@dnd-kit/react";
import { statusValues, type ApplicationStatus } from "../schema";
import type { ApplicationListItem } from "../queries";
import BoardColumn from "./board-column";
import { moveApplication } from "../actions";
import { startTransition, useOptimistic } from "react";

type ApplicationBoardProps = {
  applications: ApplicationListItem[];
};

export function ApplicationBoard({ applications }: ApplicationBoardProps) {
  const [optimisticApplications, setOptimisticApplications] = useOptimistic(
    applications,
    (current, move: { id: string; status: ApplicationStatus }) => {
      return current.map((item) =>
        item.id === move.id ? { ...item, status: move.status } : item,
      );
    },
  );

  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) return;
        const { source, target } = event.operation;
        if (!source || !target) return;

        const id = String(source.id);
        const status = String(target.id) as ApplicationStatus;
        const current = optimisticApplications.find((item) => item.id === id);
        if (!current || current.status === status) return;

        startTransition(async () => {
          setOptimisticApplications({ id, status });

          try {
            await moveApplication(String(source.id), String(target.id));
          } catch (error) {
            console.error("Không chuyển được đơn:", error);
          }
        });
      }}
    >
      <div className="flex items-start gap-3 overflow-x-auto pb-3">
        {statusValues.map((status) => (
          <BoardColumn
            key={status}
            status={status}
            columnApplications={optimisticApplications.filter(
              (item) => item.status === status,
            )}
          />
        ))}
      </div>
    </DragDropProvider>
  );
}
