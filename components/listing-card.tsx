import Link from "next/link";
import { formatPrice, type Listing } from "@/lib/listings";

export function ListingCard({ listing: l }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${l.id}`}
      className="block overflow-hidden rounded-xl border bg-card hover:border-primary"
    >
      {l.images[0] ? (
        <img
          src={l.images[0]}
          alt={l.title}
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-muted text-muted-foreground">
          بدون عکس
        </div>
      )}
      <div className="space-y-1 p-4">
        <h3 className="font-bold">{l.title}</h3>
        <p className="text-sm text-muted-foreground">{l.category}</p>
        <p className="font-bold text-primary">
          {l.sold ? "فروخته شد" : formatPrice(l.price)}
        </p>
      </div>
    </Link>
  );
}
