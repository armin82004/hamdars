"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const data = new FormData(e.currentTarget);
    const email = String(data.get("email"));
    const password = String(data.get("password"));

    const { error } = isRegister
      ? await authClient.signUp.email({
          name: String(data.get("name")),
          email,
          password,
        })
      : await authClient.signIn.email({ email, password });

    setLoading(false);
    if (error) {
      setError(isRegister ? "ثبت‌نام انجام نشد" : "ایمیل یا رمز اشتباه است");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">{isRegister ? "ثبت‌نام" : "ورود"}</h1>

      {isRegister && (
        <div className="space-y-2">
          <Label htmlFor="name">نام</Label>
          <Input id="name" name="name" required />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="email">ایمیل</Label>
        <Input id="email" name="email" type="email" dir="ltr" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">رمز عبور (حداقل ۸ کاراکتر)</Label>
        <Input
          id="password"
          name="password"
          type="password"
          dir="ltr"
          minLength={8}
          required
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {!isRegister && (
        <Link href="/forgot-password" className="block text-sm text-primary">
          رمزت رو فراموش کردی؟
        </Link>
      )}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "صبر کنید..." : isRegister ? "ثبت‌نام" : "ورود"}
      </Button>

      <Link
        href={isRegister ? "/login" : "/register"}
        className="block text-center text-sm underline"
      >
        {isRegister ? "حساب داری؟ وارد شو" : "حساب نداری؟ ثبت‌نام کن"}
      </Link>
    </form>
  );
}
