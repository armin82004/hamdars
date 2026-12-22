import Link from "next/link";
import { Heart, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-lg">
      <div
        aria-hidden
        className="h-0.5 bg-gradient-to-l from-primary via-highlight to-primary"
      />
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-2 px-3 sm:gap-4 sm:px-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-black text-primary sm:text-xl"
        >
          <img src="/logo.png" alt="" className="size-8 sm:size-9" />
          همدرس
        </Link>

        <form
          action="/listings"
          className="relative hidden max-w-sm flex-1 md:block"
        >
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="q"
            aria-label="جستجو"
            placeholder="جستجوی آگهی..."
            className="h-10 rounded-full bg-card ps-9"
          />
        </form>

        <nav className="ms-auto flex items-center gap-1 sm:gap-1.5">
          <Button
            variant="ghost"
            className="hidden sm:inline-flex"
            nativeButton={false}
            render={<Link href="/listings" />}
          >
            آگهی‌ها
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="ذخیره‌شده‌ها"
            className="hidden sm:inline-flex"
            nativeButton={false}
            render={<Link href="/favorites" />}
          >
            <Heart />
          </Button>
          <Button
            className="rounded-full px-3 sm:px-4"
            nativeButton={false}
            render={<Link href="/listings/new" />}
          >
            <Plus /> ثبت آگهی
          </Button>
          <ThemeToggle />
          <UserMenu />
        </nav>
      </div>
    </header>
  );
}
