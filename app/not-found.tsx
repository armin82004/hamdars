import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 py-20 text-center">
      <h1 className="text-2xl font-black">این صفحه پیدا نشد</h1>
      <Link href="/listings" className="text-primary underline">
        دیدن آگهی‌ها
      </Link>
    </div>
  );
}
