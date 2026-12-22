import Link from "next/link";
import { PackageOpen, Plus, Search, X } from "lucide-react";
import {
  getCategories,
  getListings,
  sorts,
  type SortKey,
} from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata = { title: "آگهی‌ها" };

const PAGE_SIZE = 12;

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
    sort?: string;
  }>;
}) {
  const {
    q = "",
    category = "",
    page: rawPage,
    sort: rawSort,
  } = await searchParams;
  const page = Math.min(Math.max(Math.floor(Number(rawPage)) || 1, 1), 1000);
  const sort: SortKey =
    rawSort && rawSort in sorts ? (rawSort as SortKey) : "new";

  // یکی بیشتر می‌گیریم تا بفهمیم صفحه‌ی بعدی هست یا نه
  const [rows, categories] = await Promise.all([
    getListings(q, category, PAGE_SIZE + 1, (page - 1) * PAGE_SIZE, sort),
    getCategories(),
  ]);
  const listings = rows.slice(0, PAGE_SIZE);
  const hasNext = rows.length > PAGE_SIZE;

  const link = (changes: Record<string, string | number>) => ({
    pathname: "/listings",
    query: { q, category, sort, page: 1, ...changes },
  });

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-black">آگهی‌ها</h1>
        <p className="text-muted-foreground">
          کتاب، جزوه و وسایل دست‌دوم دانشجویی
        </p>
      </header>

      <div className="space-y-4 rounded-2xl border bg-card p-4">
        <form className="flex gap-2">
          <Input
            name="q"
            defaultValue={q}
            aria-label="جستجو"
            placeholder="دنبال چی می‌گردی؟"
            className="h-11 min-w-0 bg-background"
          />
          {category && <input type="hidden" name="category" value={category} />}
          {sort !== "new" && <input type="hidden" name="sort" value={sort} />}
          <Button type="submit" className="h-11 shrink-0 px-5">
            <Search /> جستجو
          </Button>
        </form>

        <nav aria-label="دسته‌بندی" className="flex flex-wrap gap-2">
          {["", ...categories.map((c) => c.name)].map((name) => (
            <Link
              key={name || "all"}
              href={link({ category: name })}
              aria-current={name === category ? "true" : undefined}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                name === category
                  ? "border-primary bg-primary font-bold text-primary-foreground"
                  : "bg-background hover:border-primary"
              }`}
            >
              {name || "همه"}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex min-w-0 items-center gap-2">
          {q ? (
            <>
              <span className="break-words text-muted-foreground">
                نتایج برای «{q}»
              </span>
              <Link
                href={link({ q: "" })}
                aria-label="پاک کردن جستجو"
                className="shrink-0 rounded-full border p-1 hover:border-primary"
              >
                <X className="size-3.5" />
              </Link>
            </>
          ) : (
            <span className="text-muted-foreground">مرتب‌سازی</span>
          )}
        </div>
        <div className="flex gap-1">
          {(Object.keys(sorts) as SortKey[]).map((key) => (
            <Link
              key={key}
              href={link({ sort: key })}
              className={`rounded-lg px-3 py-1.5 ${
                key === sort
                  ? "bg-accent font-bold text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {sorts[key].label}
            </Link>
          ))}
        </div>
      </div>

      {listings.length === 0 ? (
        <div className="space-y-4 rounded-2xl border border-dashed py-20 text-center">
          <PackageOpen className="mx-auto size-12 text-muted-foreground" />
          <p className="font-bold">آگهی‌ای پیدا نشد</p>
          <p className="text-sm text-muted-foreground">
            عبارت یا دسته‌ی دیگه‌ای رو امتحان کن، یا خودت آگهی بذار.
          </p>
          <Button nativeButton={false} render={<Link href="/listings/new" />}>
            <Plus /> ثبت آگهی
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}

      {(page > 1 || hasNext) && (
        <div className="flex items-center justify-center gap-4">
          {page > 1 && (
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={link({ page: page - 1 })} />}
            >
              قبلی
            </Button>
          )}
          <span className="text-sm text-muted-foreground">
            صفحه‌ی {page.toLocaleString("fa-IR")}
          </span>
          {hasNext && (
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={link({ page: page + 1 })} />}
            >
              بعدی
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
