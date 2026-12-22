"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Mail, User } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { PasswordInput } from "@/components/password-input";
import { PasswordStrength } from "@/components/password-strength";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const isRegister = mode === "register";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const data = new FormData(e.currentTarget);
    const email = String(data.get("email"));

    const { error } = isRegister
      ? await authClient.signUp.email({
          name: String(data.get("name")).trim(),
          email,
          password,
        })
      : await authClient.signIn.email({ email, password });

    setLoading(false);
    if (error) {
      if (error.status === 429)
        setError("تلاش‌های زیاد. چند دقیقه بعد دوباره امتحان کن.");
      else if (error.code?.startsWith("USER_ALREADY_EXISTS"))
        setError("با این ایمیل قبلاً ثبت‌نام شده. وارد شو.");
      else
        setError(
          isRegister
            ? "ثبت‌نام انجام نشد. اطلاعات رو چک کن."
            : "ایمیل یا رمز اشتباه است.",
        );
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {isRegister && (
        <div className="space-y-2">
          <Label htmlFor="name">نام</Label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="name"
              name="name"
              autoComplete="name"
              className="h-11 pr-10"
              required
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">ایمیل</Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder="email@example.com"
            className="h-11 px-10"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">رمز عبور</Label>
          {!isRegister && (
            <Link
              href="/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              رمزت رو فراموش کردی؟
            </Link>
          )}
        </div>
        <PasswordInput
          id="password"
          name="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />
        {isRegister ? (
          <>
            <p className="text-xs text-muted-foreground">حداقل ۸ کاراکتر</p>
            <PasswordStrength password={password} />
          </>
        ) : null}
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <Button
        type="submit"
        className="h-11 w-full text-base"
        disabled={loading}
      >
        {loading && <Loader2 className="animate-spin" />}
        {isRegister ? "ساخت حساب" : "ورود"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {isRegister ? "حساب داری؟" : "حساب نداری؟"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-bold text-primary hover:underline"
        >
          {isRegister ? "وارد شو" : "ثبت‌نام کن"}
        </Link>
      </p>
    </form>
  );
}
