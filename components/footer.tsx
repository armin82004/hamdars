import Link from "next/link";

const links = [
  { href: "/listings", label: "آگهی‌ها" },
  { href: "/listings/new", label: "ثبت آگهی" },
  { href: "/me", label: "پروفایل من" },
];

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="space-y-2">
          <p className="text-xl font-black text-primary">همدرس</p>
          <p className="text-sm leading-7 text-muted-foreground">
            خرید و فروش کتاب و وسایل دست‌دوم بین دانشجوها
          </p>
        </div>
        <nav className="flex flex-col gap-2 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-primary">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 text-sm">
          <p className="font-bold">معامله‌ی امن</p>
          <p className="leading-7 text-muted-foreground">
            وسیله رو حضوری ببین و قبل از دیدنش پولی واریز نکن.
          </p>
        </div>
      </div>
    </footer>
  );
}
