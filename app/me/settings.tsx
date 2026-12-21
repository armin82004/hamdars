"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Settings({ name }: { name: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function changeName(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("name")).trim();
    if (!value) return;
    const { error } = await authClient.updateUser({ name: value });
    setMessage(error ? "نام ذخیره نشد" : "نام ذخیره شد");
    router.refresh();
  }

  async function changePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const { error } = await authClient.changePassword({
      currentPassword: String(data.get("current")),
      newPassword: String(data.get("next")),
      revokeOtherSessions: true,
    });
    setMessage(error ? "رمز عوض نشد. رمز فعلی رو چک کن" : "رمز عوض شد");
    if (!error) form.reset();
  }

  return (
    <section className="max-w-sm space-y-6">
      <h2 className="text-xl font-bold">تنظیمات حساب</h2>
      <form onSubmit={changeName} className="flex gap-2">
        <Input name="name" aria-label="نام" defaultValue={name} required />
        <Button type="submit">ذخیره‌ی نام</Button>
      </form>
      <form onSubmit={changePassword} className="space-y-2">
        <Input
          name="current"
          type="password"
          placeholder="رمز فعلی"
          aria-label="رمز فعلی"
          required
        />
        <Input
          name="next"
          type="password"
          placeholder="رمز جدید"
          aria-label="رمز جدید"
          minLength={8}
          required
        />
        <Button type="submit" variant="outline">
          تغییر رمز
        </Button>
      </form>
      {message && (
        <p role="status" className="text-sm">
          {message}
        </p>
      )}
    </section>
  );
}
