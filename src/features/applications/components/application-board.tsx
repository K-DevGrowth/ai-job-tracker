"use client";

import { DragDropProvider } from "@dnd-kit/react";
import { statusValues } from "../schema";
import type { ApplicationListItem } from "../queries";
import BoardColumn from "./board-column";
import { moveApplication } from "../actions";

type ApplicationBoardProps = {
  applications: ApplicationListItem[];
};

export function ApplicationBoard({ applications }: ApplicationBoardProps) {
  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) return;

        const { source, target } = event.operation;

        if (!source || !target) return;
        
        moveApplication(String(source.id), String(target.id));
      }}
    >
      <div className="flex items-start gap-3 overflow-x-auto pb-3">
        {statusValues.map((status) => (
          <BoardColumn
            key={status}
            status={status}
            columnApplications={applications.filter(
              (item) => item.status === status,
            )}
          />
        ))}
      </div>
    </DragDropProvider>
  );
}
