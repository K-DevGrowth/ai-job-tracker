import { headers } from "next/headers";
import { auth } from "./auth";
import { cache } from "react";
import { redirect } from "next/navigation";

export const getSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
  });
});

export const requireUser = async () => {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  return session.user;
};
