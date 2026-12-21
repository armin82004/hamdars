import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { formatPrice, getListing } from "@/lib/listings";
import { ListingActions } from "../../me/listing-actions";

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

  return (
    <article className="mx-auto max-w-2xl space-y-4">
      {listing.images.length > 0 && (
        <div className="flex snap-x gap-3 overflow-x-auto">
          {listing.images.map((url) => (
            <img
              key={url}
              src={url}
              alt={listing.title}
              className="h-72 w-full shrink-0 snap-center rounded-xl bg-muted object-contain"
            />
          ))}
        </div>
      )}
      <p className="text-sm text-muted-foreground">
        {listing.category}، فروشنده: {listing.seller}
      </p>
      <h1 className="text-3xl font-black">{listing.title}</h1>
      <p className="text-xl font-bold text-primary">
        {formatPrice(listing.price)}
      </p>
      <p className="whitespace-pre-line leading-8">{listing.description}</p>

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
              تا راه تماس رو ببینی.
            </p>
          )}
        </div>
      )}
    </article>
  );
}
