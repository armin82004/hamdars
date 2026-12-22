import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-black text-primary"
        >
          <img src="/logo.png" alt="" className="size-9" />
          همدرس
        </Link>
        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="hidden sm:inline-flex"
            nativeButton={false}
            render={<Link href="/listings" />}
          >
            آگهی‌ها
          </Button>
          <Button nativeButton={false} render={<Link href="/listings/new" />}>
            ثبت آگهی
          </Button>
          <ThemeToggle />
          <UserMenu />
        </nav>
      </div>
    </header>
  );
}
