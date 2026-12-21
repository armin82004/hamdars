"use client";

import Link from "next/link";
import { useTransition } from "react";
import { Check, Pencil, RotateCcw, Trash2 } from "lucide-react";
import { deleteListing, toggleSold } from "./actions";
import { Button } from "@/components/ui/button";

export function ListingActions({
  id,
  sold,
  leave,
}: {
  id: number;
  sold: boolean;
  leave?: boolean;
}) {
  const [pending, start] = useTransition();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href={`/listings/${id}/edit`} />}
      >
        <Pencil /> ویرایش
      </Button>
      <Button
        variant="outline"
        disabled={pending}
        onClick={() => start(() => toggleSold(id))}
      >
        {sold ? <RotateCcw /> : <Check />}
        {sold ? "فعال‌سازی دوباره" : "فروخته شد"}
      </Button>
      <Button
        variant="destructive"
        disabled={pending}
        onClick={() => {
          if (confirm("این آگهی برای همیشه حذف بشه؟"))
            start(() => deleteListing(id, leave));
        }}
      >
        <Trash2 /> حذف
      </Button>
    </div>
  );
}
