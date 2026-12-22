import Link from "next/link";
import { getCategories } from "@/lib/listings";

const links = [
  { href: "/listings", label: "همه‌ی آگهی‌ها" },
  { href: "/listings/new", label: "ثبت آگهی" },
  { href: "/favorites", label: "ذخیره‌شده‌ها" },
  { href: "/me", label: "پروفایل من" },
];

const rules = [
  "قبل از دیدن وسیله پولی واریز نکن",
  "تحویل رو توی جای عمومی بذار",
  "آگهی مشکوک رو گزارش کن",
];

export async function Footer() {
  const categories = await getCategories();
  const year = new Date().toLocaleDateString("fa-IR", { year: "numeric" });

  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-xl font-black text-primary">
            <img src="/logo.png" alt="" className="size-8" />
            همدرس
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            بازار خرید و فروش کتاب و وسایل دست‌دوم بین دانشجوها. ساخته‌شده توسط
            دانشجو، برای دانشجوها.
          </p>
        </div>

        <nav aria-label="لینک‌ها" className="space-y-3">
          <h2 className="font-bold">دسترسی سریع</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="دسته‌بندی‌ها" className="space-y-3">
          <h2 className="font-bold">دسته‌بندی‌ها</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/listings?category=${encodeURIComponent(c.name)}`}
                  className="hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="font-bold">معامله‌ی امن</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {rules.map((r) => (
              <li key={r} className="flex gap-2">
                <span
                  aria-hidden
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t">
        <p className="mx-auto max-w-5xl px-4 py-4 text-center text-xs text-muted-foreground">
          © {year} همدرس. همه‌ی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
