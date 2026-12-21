import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getUserListings } from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";
import { ListingActions } from "./listing-actions";
import { Settings } from "./settings";

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const listings = await getUserListings(session.user.id);
  const sold = listings.filter((l) => l.sold).length;

  return (
    <div className="space-y-10">
      <header className="flex items-center gap-4">
        <div className="flex size-16 items-center justify-center rounded-full bg-highlight text-2xl font-black text-[#1a0f00]">
          {session.user.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-2xl font-black">{session.user.name}</h1>
          <p className="text-muted-foreground">
            <bdi>{session.user.email}</bdi>
          </p>
          <p className="text-sm">
            {(listings.length - sold).toLocaleString("fa-IR")} آگهی فعال،{" "}
            {sold.toLocaleString("fa-IR")} فروخته‌شده
          </p>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">آگهی‌های من</h2>
        {listings.length === 0 ? (
          <p className="text-muted-foreground">
            هنوز آگهی نداری.{" "}
            <Link href="/listings/new" className="text-primary underline">
              اولین آگهی رو ثبت کن
            </Link>
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((l) => (
              <div key={l.id} className="space-y-2">
                <ListingCard listing={l} />
                <ListingActions id={l.id} sold={l.sold} />
              </div>
            ))}
          </div>
        )}
      </section>

      <Settings name={session.user.name} />
    </div>
  );
}
