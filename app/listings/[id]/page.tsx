import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  ChevronLeft,
  ImageOff,
  MapPin,
  Phone,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { timeAgo } from "@/lib/format";
import { formatPrice, getListing, isFavorite } from "@/lib/listings";
import { FavoriteButton } from "@/components/favorite-button";
import { ImageCarousel } from "@/components/image-carousel";
import { LocationMap } from "@/components/location-map";
import { Button } from "@/components/ui/button";
import { ListingActions } from "../../me/listing-actions";
import { ReportForm } from "./report-form";

function validId(raw: string) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = validId((await params).id);
  const listing = id ? await getListing(id) : undefined;
  return { title: listing?.title ?? "آگهی پیدا نشد" };
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = validId((await params).id);
  if (!id) notFound();

  const listing = await getListing(id);
  if (!listing) notFound();

  const session = await auth.api.getSession({ headers: await headers() });
  const isOwner = session?.user.id === listing.user_id;
  const saved = session ? await isFavorite(session.user.id, id) : false;
  const { lat, lng } = listing;
  const showPlace =
    session && (!listing.sold || isOwner) && (listing.address || lat !== null);
  const date = new Date(listing.created_at).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-w-0 space-y-6">
      <nav
        aria-label="مسیر"
        className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
      >
        <Link href="/" className="hover:text-primary">
          خانه
        </Link>
        <ChevronLeft className="size-4" />
        <Link href="/listings" className="hover:text-primary">
          آگهی‌ها
        </Link>
        <ChevronLeft className="size-4" />
        <Link
          href={`/listings?category=${encodeURIComponent(listing.category)}`}
          className="hover:text-primary"
        >
          {listing.category}
        </Link>
      </nav>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_340px]">
        <article className="min-w-0 space-y-6">
          {listing.images.length > 0 ? (
            <ImageCarousel images={listing.images} title={listing.title} />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-2xl border bg-muted text-muted-foreground">
              <ImageOff className="size-10" />
              بدون عکس
            </div>
          )}

          <div className="space-y-4">
            <h1 className="text-3xl font-black leading-snug break-words">
              {listing.title}
            </h1>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="flex items-center gap-1.5 rounded-full border bg-card px-3 py-1">
                <Tag className="size-4 text-primary" /> {listing.category}
              </span>
              <span
                className="flex items-center gap-1.5 rounded-full border bg-card px-3 py-1"
                title={date}
              >
                <Calendar className="size-4 text-primary" />{" "}
                {timeAgo(listing.created_at)}
              </span>
            </div>
          </div>

          <section className="space-y-3 rounded-2xl border bg-card p-6">
            <h2 className="font-bold">توضیحات</h2>
            <p className="whitespace-pre-line break-words leading-8 text-muted-foreground">
              {listing.description}
            </p>
          </section>

          {showPlace && (
            <section className="space-y-4 rounded-2xl border bg-card p-6">
              <h2 className="flex items-center gap-2 font-bold">
                <MapPin className="size-5 text-primary" /> محل تحویل
              </h2>
              {listing.address && (
                <p className="break-words">{listing.address}</p>
              )}
              {lat !== null && lng !== null && (
                <>
                  <LocationMap value={[lat, lng]} />
                  <a
                    href={`https://www.google.com/maps?q=${lat},${lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block font-bold text-primary underline"
                  >
                    باز کردن در Google Maps
                  </a>
                </>
              )}
            </section>
          )}
        </article>

        <aside className="min-w-0 space-y-4 lg:sticky lg:top-24">
          <div className="space-y-5 rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  listing.sold
                    ? "bg-destructive/15 text-destructive"
                    : "bg-accent text-primary"
                }`}
              >
                {listing.sold ? "فروخته شد" : "موجود"}
              </span>
              {session && !isOwner && (
                <FavoriteButton id={listing.id} saved={saved} />
              )}
            </div>

            <p className="text-3xl font-black text-primary">
              {formatPrice(listing.price)}
            </p>

            <div className="flex items-center gap-3 border-t pt-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-highlight text-lg font-black text-[#1a0f00]">
                {listing.seller.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">فروشنده</p>
                <p className="font-bold break-words">{listing.seller}</p>
              </div>
            </div>

            {!isOwner &&
              (listing.sold ? (
                <p className="rounded-xl bg-muted p-4 text-center text-sm">
                  این وسیله فروخته شده.
                </p>
              ) : session ? (
                <div className="space-y-2 rounded-xl bg-accent p-4">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="size-4" /> راه تماس
                  </p>
                  <p className="text-lg font-black break-words">
                    <bdi>{listing.contact}</bdi>
                  </p>
                </div>
              ) : (
                <div className="space-y-3 rounded-xl bg-accent p-4 text-center">
                  <p className="text-sm">
                    برای دیدن راه تماس و محل تحویل وارد شو.
                  </p>
                  <Button
                    className="w-full"
                    nativeButton={false}
                    render={<Link href="/login" />}
                  >
                    ورود یا ثبت‌نام
                  </Button>
                </div>
              ))}
          </div>

          {isOwner && (
            <div className="space-y-3 rounded-2xl border border-primary/40 bg-accent p-5">
              <p className="font-bold">
                {listing.sold ? "آگهی تو (فروخته‌شده)" : "این آگهی خودته"}
              </p>
              <ListingActions id={listing.id} sold={listing.sold} leave />
            </div>
          )}

          <div className="flex gap-3 rounded-2xl border bg-card p-5 text-sm leading-7 text-muted-foreground">
            <ShieldCheck className="mt-1 size-5 shrink-0 text-primary" />
            <p>
              وسیله رو حضوری ببین، توی جای عمومی تحویل بگیر و قبل از دیدنش پولی
              واریز نکن.
            </p>
          </div>

          {session && !isOwner && <ReportForm id={listing.id} />}
        </aside>
      </div>
    </div>
  );
}
