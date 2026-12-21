import Link from "next/link";
import { connection } from "next/server";
import { getListings } from "@/lib/listings";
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

const steps = [
  { title: "آگهی بذار", text: "عکس، قیمت و راه تماس رو وارد کن." },
  { title: "هماهنگ کنید", text: "خریدار مستقیم بهت پیام می‌ده." },
  {
    title: "توی دانشگاه تحویل بده",
    text: "وسیله رو حضوری ببینید و معامله کنید.",
  },
];

export default async function Home() {
  await connection();
  const latest = await getListings("", "", 6);

  return (
    <div className="space-y-20">
      <div className="grid items-center gap-12 py-8 md:grid-cols-2 md:py-12">
        <section className="space-y-6">
          <h1 className="text-4xl font-black leading-snug md:text-5xl md:leading-snug">
            کتاب ترم قبلت، به کار یک هم‌دانشگاهی میاد
          </h1>
          <p className="text-lg leading-8 text-muted-foreground">
            کتاب، جزوه و وسایل دست‌دوم رو از دانشجوها بخر و به دانشجوها بفروش.
          </p>
          <form action="/listings" className="flex gap-2">
            <Input
              name="q"
              aria-label="جستجو"
              placeholder="دنبال چی می‌گردی؟"
              className="h-12 bg-card"
            />
            <Button type="submit" className="h-12 px-6">
              جستجو
            </Button>
          </form>
        </section>

        <section aria-label="دسته‌بندی‌ها">
          <div className="flex items-end justify-center gap-2 border-b-8 border-primary/30 px-2">
            {shelf.map((book) => (
              <Link
                key={book.name}
                href={`/listings?category=${encodeURIComponent(book.name)}`}
                className={`flex w-14 items-center justify-center rounded-t-md transition-transform hover:-translate-y-3 focus-visible:-translate-y-3 ${book.style}`}
              >
                <span className="text-sm font-bold [writing-mode:vertical-rl]">
                  {book.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black">تازه‌ترین آگهی‌ها</h2>
          <Link href="/listings" className="text-sm text-primary underline">
            دیدن همه
          </Link>
        </div>
        {latest.length === 0 ? (
          <p className="text-muted-foreground">
            هنوز آگهی‌ای نیست. اولین آگهی رو تو ثبت کن.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-black">چطور کار می‌کنه؟</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-primary pt-4">
              <h3 className="font-bold">
                {(i + 1).toLocaleString("fa-IR")}. {s.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
