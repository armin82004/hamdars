import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { auth } from "@/lib/auth";
import { formatPrice, getUserListings } from "@/lib/listings";
import { Button } from "@/components/ui/button";
import { ListingActions } from "./listing-actions";
import { Settings } from "./settings";

export const metadata = { title: "پروفایل من" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const tab = (await searchParams).tab === "sold" ? "sold" : "active";
  const listings = await getUserListings(session.user.id);
  const sold = listings.filter((l) => l.sold);
  const active = listings.filter((l) => !l.sold);
  const shown = tab === "sold" ? sold : active;

  const tabs = [
    { id: "active", label: "فعال", count: active.length },
    { id: "sold", label: "فروخته‌شده", count: sold.length },
  ];

  return (
    <div className="min-w-0 space-y-8">
      <header className="overflow-hidden rounded-2xl border bg-card">
        <div className="h-24 bg-gradient-to-l from-primary to-[#ffd166]" />
        <div className="flex flex-wrap items-end justify-between gap-4 px-6 pb-6">
          <div className="min-w-0 space-y-3">
            <div className="-mt-10 flex size-20 items-center justify-center rounded-2xl border-4 border-card bg-highlight text-3xl font-black text-[#1a0f00]">
              {session.user.name.charAt(0)}
            </div>
            <h1 className="text-2xl font-black break-words">
              {session.user.name}
            </h1>
            <p className="text-sm text-muted-foreground break-all">
              <bdi>{session.user.email}</bdi>
            </p>
            <p className="text-sm text-muted-foreground">
              عضو از{" "}
              {new Date(session.user.createdAt).toLocaleDateString("fa-IR", {
                year: "numeric",
                month: "long",
              })}
            </p>
          </div>
          <Button
            className="h-10 px-4"
            nativeButton={false}
            render={<Link href="/listings/new" />}
          >
            <Plus /> آگهی جدید
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_300px]">
        <section className="min-w-0 space-y-4">
          <nav className="flex gap-6 border-b">
            {tabs.map((t) => (
              <Link
                key={t.id}
                href={`/me?tab=${t.id}`}
                className={`-mb-px border-b-2 pb-3 font-bold ${
                  tab === t.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground"
                }`}
              >
                {t.label} ({t.count.toLocaleString("fa-IR")})
              </Link>
            ))}
          </nav>

          {shown.length === 0 ? (
            <p className="rounded-xl border border-dashed py-16 text-center text-muted-foreground">
              {tab === "sold" ? "هنوز چیزی نفروختی." : "آگهی فعالی نداری."}
            </p>
          ) : (
            shown.map((l) => (
              <article
                key={l.id}
                className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row"
              >
                <Link href={`/listings/${l.id}`} className="shrink-0">
                  {l.images[0] ? (
                    <img
                      src={l.images[0]}
                      alt={l.title}
                      className="h-32 w-full rounded-lg object-cover sm:w-32"
                    />
                  ) : (
                    <div className="flex h-32 w-full items-center justify-center rounded-lg bg-muted text-sm sm:w-32">
                      بدون عکس
                    </div>
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <Link
                      href={`/listings/${l.id}`}
                      className="text-lg font-bold break-words hover:text-primary"
                    >
                      {l.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {l.category}
                    </p>
                    <p className="font-bold text-primary">
                      {formatPrice(l.price)}
                    </p>
                  </div>
                  <ListingActions id={l.id} sold={l.sold} />
                </div>
              </article>
            ))
          )}
        </section>

        <Settings name={session.user.name} />
      </div>
    </div>
  );
}
