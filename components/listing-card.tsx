import Link from "next/link";
import { ImageOff } from "lucide-react";
import { timeAgo } from "@/lib/format";
import { formatPrice, type Listing } from "@/lib/listings";

export function ListingCard({ listing: l }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${l.id}`}
      className="group block overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {l.images[0] ? (
          <img
            src={l.images[0]}
            alt={l.title}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff className="size-8" />
            <span className="text-sm">بدون عکس</span>
          </div>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold backdrop-blur">
          {l.category}
        </span>
        {l.sold && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <span className="-rotate-6 rounded-lg border-2 border-white px-4 py-1 text-lg font-black text-white">
              فروخته شد
            </span>
          </div>
        )}
      </div>
      <div className="space-y-2 p-4">
        <h3 className="line-clamp-1 font-bold">{l.title}</h3>
        <div className="flex items-center justify-between gap-2">
          <p className="font-black text-primary">{formatPrice(l.price)}</p>
          <p className="text-xs text-muted-foreground">
            {timeAgo(l.created_at)}
          </p>
        </div>
      </div>
    </Link>
  );
}
