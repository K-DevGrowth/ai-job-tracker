import { createAuthClient } from "better-auth/client";
export const authClient = createAuthClient();

export const signInGoogle = async () => {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/dashboard",
  });
};
