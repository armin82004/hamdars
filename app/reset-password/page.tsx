import Link from "next/link";
import { ResetForm } from "./form";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <p className="text-center">
        لینک معتبر نیست.{" "}
        <Link href="/forgot-password" className="text-primary underline">
          دوباره درخواست بده
        </Link>
      </p>
    );
  }
  return <ResetForm token={token} />;
}
