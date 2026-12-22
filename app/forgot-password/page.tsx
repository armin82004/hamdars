import { AuthShell } from "@/components/auth-shell";
import { ForgotForm } from "./form";

export const metadata = { title: "فراموشی رمز" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="فراموشی رمز"
      subtitle="ایمیلت رو بنویس تا لینک تعیین رمز جدید برات بفرستیم."
    >
      <ForgotForm />
    </AuthShell>
  );
}
