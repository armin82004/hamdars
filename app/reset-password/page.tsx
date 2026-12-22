import Link from "next/link";
import { LinkIcon } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { ResetForm } from "./form";

export const metadata = { title: "رمز جدید" };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;

  if (!token || error) {
    return (
      <AuthShell
        title="لینک معتبر نیست"
        subtitle="این لینک منقضی شده یا قبلاً استفاده شده."
      >
        <div className="space-y-5 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <LinkIcon className="size-8" />
          </span>
          <Button
            className="h-11 w-full text-base"
            nativeButton={false}
            render={<Link href="/forgot-password" />}
          >
            درخواست لینک جدید
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="رمز جدید" subtitle="یک رمز تازه و قوی انتخاب کن.">
      <ResetForm token={token} />
    </AuthShell>
  );
}
