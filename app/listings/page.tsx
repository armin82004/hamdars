import Link from "next/link";
import { formatPrice, getCategories, getListings } from "@/lib/listings";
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
            <Link
              key={l.id}
              href={`/listings/${l.id}`}
              className="overflow-hidden rounded-xl border bg-card hover:border-primary"
            >
              {l.images[0] ? (
                <img
                  src={l.images[0]}
                  alt={l.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-muted text-muted-foreground">
                  بدون عکس
                </div>
              )}
              <div className="space-y-1 p-4">
                <h2 className="font-bold">{l.title}</h2>
                <p className="text-sm text-muted-foreground">{l.category}</p>
                <p className="font-bold text-primary">{formatPrice(l.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
