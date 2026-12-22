"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Mail, MailCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ForgotForm() {
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: "/reset-password",
    });
    setLoading(false);
    if (error) return setError("ارسال نشد. کمی بعد دوباره امتحان کن.");
    setSentTo(email);
  }

  if (sentTo) {
    return (
      <div className="space-y-5 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent text-primary">
          <MailCheck className="size-8" />
        </span>
        <p className="leading-8">
          اگه <bdi className="font-bold">{sentTo}</bdi> ثبت شده باشه، لینک
          بازیابی تا چند دقیقه‌ی دیگه می‌رسه. پوشه‌ی Spam رو هم ببین.
        </p>
        <Button variant="outline" onClick={() => setSentTo("")}>
          ارسال دوباره
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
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
        ارسال لینک بازیابی
      </Button>

      <Link
        href="/login"
        className="flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowRight className="size-4" /> بازگشت به ورود
      </Link>
    </form>
  );
}
