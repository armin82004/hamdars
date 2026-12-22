import { BookOpen, Check } from "lucide-react";

const perks = [
  "ثبت آگهی کاملاً رایگانه",
  "خرید و فروش حضوری و امن توی دانشگاه",
  "آگهی‌های موردعلاقه‌ات رو ذخیره کن",
];

const books = [
  "h-24 bg-black/40",
  "h-32 bg-black/25",
  "h-20 bg-black/40",
  "h-28 bg-black/25",
];

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border bg-card shadow-sm lg:min-h-[34rem] lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div
          aria-hidden
          className="absolute -top-16 -right-16 size-56 rounded-full bg-white/15"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-12 size-64 rounded-full bg-black/10"
        />

        <div className="relative space-y-6">
          <p className="flex items-center gap-2 text-lg font-black">
            <BookOpen className="size-6" /> همدرس
          </p>
          <h2 className="text-3xl font-black leading-[1.6]">
            به بازار دانشجوها خوش اومدی
          </h2>
          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 leading-7">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-black/20">
                  <Check className="size-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden
          className="relative flex items-end gap-2 border-b-4 border-black/25"
        >
          {books.map((style, i) => (
            <span key={i} className={`w-8 rounded-t-md ${style}`} />
          ))}
        </div>
      </aside>

      <section className="min-w-0 flex flex-col justify-center p-6 sm:p-10">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-black">{title}</h1>
          <p className="text-muted-foreground">{subtitle}</p>
        </div>
        {children}
      </section>
    </div>
  );
}
