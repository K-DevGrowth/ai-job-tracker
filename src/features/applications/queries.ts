import { db } from "@/db";

export async function getApplications(userId: string) {
  return await db.query.application.findMany({
    where: { userId },
    orderBy: { position: "asc" },
  });
}
