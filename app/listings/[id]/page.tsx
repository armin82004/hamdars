import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { auth } from "@/lib/auth";
import { formatPrice, getListing, isFavorite } from "@/lib/listings";
import { FavoriteButton } from "@/components/favorite-button";
import { ImageCarousel } from "@/components/image-carousel";
import { LocationMap } from "@/components/location-map";
import { ListingActions } from "../../me/listing-actions";
import { ReportForm } from "./report-form";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  const valid = Number.isInteger(id) && id > 0 && id <= 2147483647;
  const listing = valid ? await getListing(id) : undefined;
  return { title: listing?.title ?? "آگهی پیدا نشد" };
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) notFound();

  const listing = await getListing(id);
  if (!listing) notFound();

  const session = await auth.api.getSession({ headers: await headers() });
  const isOwner = session?.user.id === listing.user_id;
  const saved = session ? await isFavorite(session.user.id, id) : false;
  const { lat, lng } = listing;
  const showPlace =
    session && (!listing.sold || isOwner) && (listing.address || lat !== null);

  return (
    <article className="mx-auto max-w-2xl space-y-4">
      {listing.images.length > 0 && (
        <ImageCarousel images={listing.images} title={listing.title} />
      )}
      <p className="text-sm text-muted-foreground">
        {listing.category}، فروشنده: {listing.seller}
      </p>
      <h1 className="text-3xl font-black">{listing.title}</h1>
      <div className="flex items-center justify-between gap-4">
        <p className="text-xl font-bold text-primary">
          {formatPrice(listing.price)}
        </p>
        {session && !isOwner && (
          <FavoriteButton id={listing.id} saved={saved} />
        )}
      </div>
      <p className="whitespace-pre-line leading-8">{listing.description}</p>

      {showPlace && (
        <section className="space-y-3 rounded-xl border bg-card p-4">
          <h2 className="flex items-center gap-2 font-bold">
            <MapPin className="size-5 text-primary" /> محل تحویل
          </h2>
          {listing.address && <p>{listing.address}</p>}
          {lat !== null && lng !== null && (
            <>
              <LocationMap value={[lat, lng]} />
              <a
                href={`https://www.google.com/maps?q=${lat},${lng}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-primary underline"
              >
                باز کردن در Google Maps
              </a>
            </>
          )}
        </section>
      )}

      {isOwner ? (
        <div className="space-y-3 rounded-lg border border-primary/40 bg-accent p-4">
          <p className="font-bold">
            {listing.sold ? "آگهی تو (فروخته‌شده)" : "این آگهی خودته"}
          </p>
          <ListingActions id={listing.id} sold={listing.sold} leave />
        </div>
      ) : (
        <div className="rounded-lg border bg-card p-4">
          {listing.sold ? (
            <p className="font-bold">این وسیله فروخته شده.</p>
          ) : session ? (
            <p>
              راه تماس: <bdi className="font-bold">{listing.contact}</bdi>
            </p>
          ) : (
            <p>
              <Link href="/login" className="underline">
                وارد شو
              </Link>{" "}
              تا راه تماس و محل تحویل رو ببینی.
            </p>
          )}
        </div>
      )}
      {session && !isOwner && <ReportForm id={listing.id} />}
    </article>
  );
}
