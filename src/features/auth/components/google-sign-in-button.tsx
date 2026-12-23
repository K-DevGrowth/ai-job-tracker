"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";

export function GoogleSignInButton() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleGoogleSignIn() {
    setIsSubmitting(true);
    setErrorMessage("");

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });

    if (error) {
      setErrorMessage("Chưa đăng nhập được bằng Google. Vui lòng thử lại.");
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleSignIn}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Đang chuyển đến Google…" : "Đăng nhập bằng Google"}
      </Button>
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </>
  );
}
