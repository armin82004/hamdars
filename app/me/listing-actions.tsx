"use client";

import { useTransition } from "react";
import { deleteListing, toggleSold } from "./actions";
import { Button } from "@/components/ui/button";

export function ListingActions({ id, sold }: { id: number; sold: boolean }) {
  const [pending, start] = useTransition();

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        className="flex-1"
        disabled={pending}
        onClick={() => start(() => toggleSold(id))}
      >
        {sold ? "دوباره فعال کن" : "فروخته شد"}
      </Button>
      <Button
        variant="destructive"
        disabled={pending}
        onClick={() => {
          if (confirm("این آگهی برای همیشه حذف بشه؟"))
            start(() => deleteListing(id));
        }}
      >
        حذف
      </Button>
    </div>
  );
}
