"use server";

import { requireUser } from "@/lib/session";
import { createApplicationSchema, statusValues } from "./schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { application, applicationEvent } from "@/db/schema";
import z from "zod";
import { and, eq } from "drizzle-orm";

export type CreateApplicationState = {
  fieldErrors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

export async function createApplication(
  _prevState: CreateApplicationState,
  formData: FormData,
): Promise<CreateApplicationState> {
  const user = await requireUser();
  const values = Object.fromEntries(formData) as Record<string, string>;
  const result = createApplicationSchema.safeParse(values);

  if (!result.success) {
    return { fieldErrors: z.flattenError(result.error).fieldErrors, values };
  }

  await db.transaction(async (tx) => {
    const [created] = await tx
      .insert(application)
      .values({
        ...result.data,
        userId: user.id,
        position: Date.now(),
        appliedAt: result.data.status === "applied" ? new Date() : null,
      })
      .returning({ id: application.id });

    await tx.insert(applicationEvent).values({
      applicationId: created.id,
      userId: user.id,
      type: "created",
      toStatus: result.data.status,
    });
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateApplication(
  id: string,
  _prevState: CreateApplicationState,
  formData: FormData,
): Promise<CreateApplicationState> {
  const user = await requireUser();
  if (!z.uuid().safeParse(id).success) return {};

  const values = Object.fromEntries(formData) as Record<string, string>;
  const result = createApplicationSchema.safeParse(values);

  if (!result.success) {
    return { fieldErrors: z.flattenError(result.error).fieldErrors, values };
  }

  await db.transaction(async (tx) => {
    const owned = and(eq(application.id, id), eq(application.userId, user.id));

    const [current] = await tx
      .select()
      .from(application)
      .where(owned)
      .for("update");
    if (!current) return;

    await tx
      .update(application)
      .set({
        ...result.data,
        appliedAt:
          current.appliedAt ??
          (result.data.status === "applied" ? new Date() : null),
      })
      .where(owned);

    if (current.status !== result.data.status) {
      await tx.insert(applicationEvent).values({
        applicationId: current.id,
        userId: user.id,
        type: "status_changed",
        fromStatus: current.status,
        toStatus: result.data.status,
      });
    }
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function deleteApplication(id: string) {
  const user = await requireUser();

  if (!z.uuid().safeParse(id).success) return;

  await db
    .delete(application)
    .where(and(eq(application.id, id), eq(application.userId, user.id)));

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function moveApplication(id: string, toStatus: string) {
  const user = await requireUser();

  const status = z.enum(statusValues).safeParse(toStatus);
  if (!z.uuid().safeParse(id).success || !status.success) return;

  await db.transaction(async (tx) => {
    const owned = and(eq(application.id, id), eq(application.userId, user.id));

    const [current] = await tx
      .select()
      .from(application)
      .where(owned)
      .for("update");
    if (!current || current.status === status.data) return;

    await tx
      .update(application)
      .set({
        status: status.data,
        appliedAt:
          current.appliedAt ?? (status.data === "applied" ? new Date() : null),
        position: Date.now(),
      })
      .where(owned);

    await tx.insert(applicationEvent).values({
      applicationId: current.id,
      userId: user.id,
      type: "status_changed",
      fromStatus: current.status,
      toStatus: status.data,
    });
  });

  revalidatePath("/dashboard");
}
