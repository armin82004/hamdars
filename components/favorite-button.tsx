"use client";

import { useTransition } from "react";
import { Heart } from "lucide-react";
import { setFavorite } from "@/app/favorites/actions";
import { Button } from "@/components/ui/button";

export function FavoriteButton({ id, saved }: { id: number; saved: boolean }) {
  const [pending, start] = useTransition();

  return (
    <Button
      variant="outline"
      aria-pressed={saved}
      disabled={pending}
      onClick={() => start(() => setFavorite(id, !saved))}
    >
      <Heart className={saved ? "fill-primary text-primary" : ""} />
      {saved ? "ذخیره شده" : "ذخیره"}
    </Button>
  );
}
