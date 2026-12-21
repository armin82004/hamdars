"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <div className="size-9 animate-pulse rounded-full bg-muted" />;
  }

  if (!session) {
    return (
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href="/login" />}
      >
        ورود
      </Button>
    );
  }

  async function logout() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="منوی کاربر"
        className="flex size-9 items-center justify-center rounded-full bg-highlight font-bold text-[#1a0f00]"
      >
        {session.user.name.charAt(0)}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{session.user.name}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/me" />}>
          پروفایل من
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/favorites" />}>
          ذخیره‌شده‌ها
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/listings" />}>
          آگهی‌ها
        </DropdownMenuItem>
        <DropdownMenuItem onClick={logout}>خروج</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
