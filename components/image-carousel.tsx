"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ImageCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const i = Math.min(index, images.length - 1);
  const go = (step: number) =>
    setIndex((i + step + images.length) % images.length);
  const arrow =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80";

  return (
    <div className="space-y-3 rounded-2xl border bg-card p-3">
      <div
        className="relative overflow-hidden rounded-xl bg-muted"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (images.length > 1 && Math.abs(dx) > 50) go(dx > 0 ? 1 : -1);
        }}
      >
        <img
          src={images[i]}
          alt={title}
          className="aspect-[4/3] w-full object-contain"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="عکس قبلی"
              onClick={() => go(-1)}
              className={`${arrow} right-3`}
            >
              <ChevronRight />
            </button>
            <button
              type="button"
              aria-label="عکس بعدی"
              onClick={() => go(1)}
              className={`${arrow} left-3`}
            >
              <ChevronLeft />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex justify-center gap-2">
          {images.map((url, n) => (
            <button
              key={url}
              type="button"
              aria-label={`عکس ${(n + 1).toLocaleString("fa-IR")}`}
              onClick={() => setIndex(n)}
              className={`size-16 overflow-hidden rounded-lg border-2 ${n === i ? "border-primary" : "border-transparent opacity-60"}`}
            >
              <img src={url} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
