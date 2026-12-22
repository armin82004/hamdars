import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowLeft,
  BedDouble,
  BookOpen,
  Camera,
  FileText,
  Handshake,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { getCategoryCounts, getHomeStats, getListings } from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const shelf = [
  { name: "کتاب درسی", style: "h-56 bg-primary text-primary-foreground" },
  { name: "جزوه", style: "h-44 bg-[#ffd166] text-[#1a0f00]" },
  { name: "لوازم مهندسی", style: "h-52 bg-[#e8590c] text-[#1a0f00]" },
  { name: "دیجیتال", style: "h-48 bg-[#404040] text-white" },
  { name: "خوابگاه", style: "h-40 bg-[#a8550a] text-white" },
];

const icons: Record<string, LucideIcon> = {
  "کتاب درسی": BookOpen,
  جزوه: FileText,
  "لوازم مهندسی": Wrench,
  دیجیتال: Smartphone,
  خوابگاه: BedDouble,
};

const popular = ["ریاضی", "فیزیک", "ماشین حساب", "لپ‌تاپ", "جزوه"];

const steps = [
  {
    icon: Camera,
    title: "آگهی بذار",
    text: "عکس، قیمت و محل تحویل رو وارد کن. کمتر از یک دقیقه طول می‌کشه.",
  },
  {
    icon: MessageCircle,
    title: "هماهنگ کنید",
    text: "خریدار مستقیم از راه تماسی که گذاشتی بهت پیام می‌ده.",
  },
  {
    icon: Handshake,
    title: "حضوری تحویل بده",
    text: "توی دانشگاه، وسیله رو ببینید و همون‌جا معامله کنید.",
  },
];

const trust = [
  {
    icon: ShieldCheck,
    title: "فقط حضوری",
    text: "قبل از دیدن وسیله هیچ پولی واریز نکن.",
  },
  {
    icon: MapPin,
    title: "جای عمومی",
    text: "تحویل رو توی محیط دانشگاه و جای شلوغ بذار.",
  },
  {
    icon: Search,
    title: "گزارش آگهی",
    text: "آگهی مشکوک دیدی؟ با یک کلیک گزارشش کن.",
  },
];

const fa = (n: number) => n.toLocaleString("fa-IR");

export default async function Home() {
  await connection();
  const [latest, stats, categories] = await Promise.all([
    getListings("", "", 6),
    getHomeStats(),
    getCategoryCounts(),
  ]);

  return (
    <div className="space-y-24">
      {/* هیرو */}
      <section className="relative isolate grid grid-cols-1 items-center gap-10 py-6 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-3xl opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          style={{
            backgroundImage:
              "radial-gradient(var(--border) 1.2px, transparent 1.2px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="min-w-0 space-y-7">
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            بازار دست‌دوم دانشجوهای دانشگاه
          </p>
          <h1 className="text-3xl font-black leading-[1.6] sm:text-4xl sm:leading-[1.6] md:text-5xl md:leading-[1.5]">
            کتاب ترم قبلت،{" "}
            <span className="bg-[linear-gradient(transparent_62%,var(--highlight)_62%)] px-1">
              به کار یک هم‌دانشگاهی
            </span>{" "}
            میاد
          </h1>
          <p className="max-w-lg text-lg leading-8 text-muted-foreground">
            کتاب، جزوه و وسایل دست‌دوم رو ارزون‌تر از دانشجوها بخر، و چیزهایی که
            دیگه لازم نداری رو به یک نفر دیگه بفروش.
          </p>

          <form
            action="/listings"
            className="flex max-w-lg gap-2 rounded-2xl border bg-card p-2 shadow-sm"
          >
            <Input
              name="q"
              aria-label="جستجو"
              placeholder="دنبال چی می‌گردی؟"
              className="h-11 min-w-0 border-0 bg-transparent shadow-none focus-visible:ring-0"
            />
            <Button type="submit" className="h-11 shrink-0 px-5">
              <Search /> جستجو
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">پرتکرار:</span>
            {popular.map((word) => (
              <Link
                key={word}
                href={`/listings?q=${encodeURIComponent(word)}`}
                className="rounded-full border bg-card px-3 py-1 hover:border-primary hover:text-primary"
              >
                {word}
              </Link>
            ))}
          </div>
        </div>

        <div aria-label="دسته‌بندی‌ها" className="relative min-w-0">
          <div
            aria-hidden
            className="absolute inset-6 -z-10 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="overflow-hidden rounded-3xl border bg-card/70 p-4 pt-8 backdrop-blur sm:p-6 sm:pt-10">
            <div className="flex items-end justify-center gap-1.5 border-b-8 border-primary/40 sm:gap-2.5">
              {shelf.map((book) => (
                <Link
                  key={book.name}
                  href={`/listings?category=${encodeURIComponent(book.name)}`}
                  className={`flex w-11 items-center justify-center rounded-t-lg shadow-md transition-transform hover:-translate-y-3 focus-visible:-translate-y-3 sm:w-14 ${book.style}`}
                >
                  <span className="text-xs font-bold [writing-mode:vertical-rl] sm:text-sm">
                    {book.name}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              روی یک کتاب بزن و دسته‌اش رو ببین
            </p>
          </div>
        </div>
      </section>

      {/* آمار */}
      <section className="-mt-12 grid grid-cols-3 divide-x divide-x-reverse rounded-2xl border bg-card py-6 text-center">
        {[
          { value: stats.active, label: "آگهی فعال" },
          { value: stats.sold, label: "معامله‌ی موفق" },
          { value: stats.users, label: "عضو" },
        ].map((s) => (
          <div key={s.label}>
            <p className="text-2xl font-black text-primary sm:text-3xl">
              {fa(s.value)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {s.label}
            </p>
          </div>
        ))}
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="space-y-6">
        <h2 className="text-2xl font-black">دنبال چی هستی؟</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {categories.map((c) => {
            const Icon = icons[c.name] ?? BookOpen;
            return (
              <Link
                key={c.name}
                href={`/listings?category=${encodeURIComponent(c.name)}`}
                className="group space-y-3 rounded-2xl border bg-card p-5 transition-colors hover:border-primary"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <p className="font-bold">{c.name}</p>
                <p className="text-sm text-muted-foreground">
                  {fa(c.count)} آگهی
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* تازه‌ترین‌ها */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black">تازه‌ترین آگهی‌ها</h2>
          <Link
            href="/listings"
            className="flex items-center gap-1 text-sm font-bold text-primary"
          >
            دیدن همه <ArrowLeft className="size-4" />
          </Link>
        </div>
        {latest.length === 0 ? (
          <div className="rounded-2xl border border-dashed py-16 text-center text-muted-foreground">
            هنوز آگهی‌ای نیست. اولین آگهی رو تو ثبت کن.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>

      {/* چطور کار می‌کنه */}
      <section className="space-y-8">
        <h2 className="text-2xl font-black">چطور کار می‌کنه؟</h2>
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative space-y-3 overflow-hidden rounded-2xl border bg-card p-6"
            >
              <span
                aria-hidden
                className="absolute -top-4 left-4 text-8xl font-black text-primary/10"
              >
                {fa(i + 1)}
              </span>
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <s.icon className="size-5" />
              </span>
              <h3 className="font-bold">{s.title}</h3>
              <p className="leading-7 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* معامله‌ی امن */}
      <section className="grid grid-cols-1 gap-8 rounded-3xl bg-secondary p-6 sm:p-8 md:grid-cols-[1fr_2fr] md:p-10">
        <div className="space-y-2">
          <h2 className="text-2xl font-black">معامله‌ی امن</h2>
          <p className="leading-7 text-muted-foreground">
            چند قاعده‌ی ساده که جلوی دردسر رو می‌گیره.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {trust.map((t) => (
            <li key={t.title} className="space-y-2">
              <t.icon className="size-6 text-primary" />
              <h3 className="font-bold">{t.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">
                {t.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* دعوت به اقدام */}
      <section className="relative overflow-hidden rounded-3xl bg-primary p-8 text-center text-primary-foreground sm:p-10 md:p-14">
        <div
          aria-hidden
          className="absolute -top-16 -right-16 size-56 rounded-full bg-white/15"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -left-10 size-64 rounded-full bg-black/10"
        />
        <div className="relative space-y-5">
          <h2 className="text-2xl font-black sm:text-3xl">
            چیزی داری که دیگه لازمش نداری؟
          </h2>
          <p className="mx-auto max-w-md leading-8 opacity-90">
            ثبت آگهی رایگانه و چند دقیقه بیشتر وقت نمی‌گیره.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="h-12 px-8 text-base"
            nativeButton={false}
            render={<Link href="/listings/new" />}
          >
            ثبت آگهی رایگان
          </Button>
        </div>
      </section>
    </div>
  );
}
