import Link from "next/link";
import { getCategories, getListings } from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata = { title: "آگهی‌ها" };

const PAGE_SIZE = 12;

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  const { q = "", category = "", page: rawPage } = await searchParams;
  const page = Math.min(Math.max(Math.floor(Number(rawPage)) || 1, 1), 1000);

  // یکی بیشتر می‌گیریم تا بفهمیم صفحه‌ی بعدی هست یا نه
  const [rows, categories] = await Promise.all([
    getListings(q, category, PAGE_SIZE + 1, (page - 1) * PAGE_SIZE),
    getCategories(),
  ]);
  const listings = rows.slice(0, PAGE_SIZE);
  const hasNext = rows.length > PAGE_SIZE;
  const pageLink = (n: number) => ({
    pathname: "/listings",
    query: { q, category, page: n },
  });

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
          آگهی‌ای پیدا نشد.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center gap-4">
        {page > 1 && (
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={pageLink(page - 1)} />}
          >
            قبلی
          </Button>
        )}
        {(page > 1 || hasNext) && (
          <span className="text-sm text-muted-foreground">
            صفحه‌ی {page.toLocaleString("fa-IR")}
          </span>
        )}
        {hasNext && (
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={pageLink(page + 1)} />}
          >
            بعدی
          </Button>
        )}
      </div>
    </div>
  );
}
