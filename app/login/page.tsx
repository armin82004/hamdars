import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export const metadata = { title: "ورود" };

export default async function LoginPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect("/");

  return (
    <AuthShell
      title="خوش برگشتی"
      subtitle="برای ثبت آگهی و دیدن راه تماس وارد شو."
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
