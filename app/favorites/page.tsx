import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getFavorites } from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";

export const metadata = { title: "ذخیره‌شده‌ها" };

export default async function FavoritesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const listings = await getFavorites(session.user.id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">ذخیره‌شده‌ها</h1>
      {listings.length === 0 ? (
        <p className="text-muted-foreground">
          هنوز چیزی ذخیره نکردی.{" "}
          <Link href="/listings" className="text-primary underline">
            آگهی‌ها رو ببین
          </Link>
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
