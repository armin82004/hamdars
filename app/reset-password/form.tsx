"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ResetForm({ token }: { token: string }) {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const newPassword = String(new FormData(e.currentTarget).get("password"));
    const { error } = await authClient.resetPassword({ newPassword, token });
    if (error) return setError("رمز عوض نشد. شاید لینک منقضی شده.");
    router.push("/login");
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">رمز جدید</h1>
      <Input
        name="password"
        type="password"
        dir="ltr"
        aria-label="رمز جدید"
        minLength={8}
        required
      />
      <Button type="submit" className="w-full">
        ذخیره‌ی رمز
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
