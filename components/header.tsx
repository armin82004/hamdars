import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold">
          همدرس
        </Link>
        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link href="/listings" />}
          >
            آگهی‌ها
          </Button>
          <Button nativeButton={false} render={<Link href="/listings/new" />}>
            ثبت آگهی
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
