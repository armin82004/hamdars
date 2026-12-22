"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: "/reset-password",
    });
    setMessage(
      error
        ? "ارسال نشد. کمی بعد دوباره امتحان کن."
        : "اگه این ایمیل ثبت شده باشه، لینک بازیابی براش فرستاده می‌شه.",
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">فراموشی رمز</h1>
      <Input
        name="email"
        type="email"
        dir="ltr"
        aria-label="ایمیل"
        placeholder="email@example.com"
        required
      />
      <Button type="submit" className="w-full">
        ارسال لینک
      </Button>
      {message && (
        <p role="status" className="text-sm">
          {message}
        </p>
      )}
    </form>
  );
}
