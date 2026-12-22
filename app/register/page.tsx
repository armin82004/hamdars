import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export const metadata = { title: "ثبت‌نام" };

export default async function RegisterPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect("/");

  return (
    <AuthShell title="ساخت حساب" subtitle="کمتر از یک دقیقه طول می‌کشه.">
      <AuthForm mode="register" />
    </AuthShell>
  );
}
