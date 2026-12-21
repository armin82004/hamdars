"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
    <Card>
      <CardHeader>
        <CardTitle>تنظیمات حساب</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={changeName} className="space-y-3">
          <Label htmlFor="name">نام</Label>
          <Input id="name" name="name" defaultValue={name} required />
          <Button type="submit" className="w-full">
            ذخیره‌ی نام
          </Button>
        </form>
        <form onSubmit={changePassword} className="space-y-3 border-t pt-6">
          <Label htmlFor="current">رمز فعلی</Label>
          <Input
            id="current"
            name="current"
            type="password"
            dir="ltr"
            required
          />
          <Label htmlFor="next">رمز جدید</Label>
          <Input
            id="next"
            name="next"
            type="password"
            dir="ltr"
            minLength={8}
            required
          />
          <Button type="submit" variant="outline" className="w-full">
            تغییر رمز
          </Button>
        </form>
        {message && (
          <p role="status" className="text-sm">
            {message}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
