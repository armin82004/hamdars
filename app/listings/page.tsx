import Link from "next/link";
import { getCategories, getListings } from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "" } = await searchParams;
  const [listings, categories] = await Promise.all([
    getListings(q, category),
    getCategories(),
  ]);

  return (
    <div className="space-y-6">
      <form className="flex gap-2">
        <Input
          name="q"
          defaultValue={q}
          aria-label="جستجو"
          placeholder="جستجو..."
          className="bg-card"
        />
        {category && <input type="hidden" name="category" value={category} />}
        <Button type="submit">جستجو</Button>
      </form>

      <nav className="flex flex-wrap gap-2">
        {["", ...categories.map((c) => c.name)].map((name) => (
          <Link
            key={name || "all"}
            href={{ pathname: "/listings", query: { q, category: name } }}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              name === category
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card"
            }`}
          >
            {name || "همه"}
          </Link>
        ))}
      </nav>

      {listings.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          آگهی‌ای پیدا نشد. عبارت یا دسته‌ی دیگه‌ای رو امتحان کن.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
