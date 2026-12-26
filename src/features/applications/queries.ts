import { db } from "@/db";
import { requireUser } from "@/lib/session";
import z from "zod";

export async function getApplications() {
  const user = await requireUser();

  return await db.query.application.findMany({
    where: { userId: user.id },
    orderBy: { position: "asc" },
    columns: { jdText: false },
  });
}

export type ApplicationListItem = Awaited<
  ReturnType<typeof getApplications>
>[number];

export async function getApplicationById(id: string) {
  const user = await requireUser();

  if (!z.uuid().safeParse(id).success) return;

  return await db.query.application.findFirst({
    where: { userId: user.id, id },
  });
}
