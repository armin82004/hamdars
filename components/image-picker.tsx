"use client";

import { useState } from "react";
import { ImagePlus, X } from "lucide-react";

export type NewImage = { file: File; url: string };

type Props = {
  kept: string[];
  added: NewImage[];
  onKeptChange: (kept: string[]) => void;
  onAddedChange: (added: NewImage[]) => void;
};

function Thumb({ src, onRemove }: { src: string; onRemove: () => void }) {
  return (
    <div className="relative size-24">
      <img
        src={src}
        alt="پیش‌نمایش عکس"
        className="size-full rounded-lg border object-cover"
      />
      <button
        type="button"
        onClick={onRemove}
        aria-label="حذف عکس"
        className="absolute -top-2 -left-2 rounded-full bg-destructive p-1 text-white"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}

export function ImagePicker({
  kept,
  added,
  onKeptChange,
  onAddedChange,
}: Props) {
  const [error, setError] = useState("");
  const count = kept.length + added.length;

  function addFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";

    const size = [...added.map((a) => a.file), ...files].reduce(
      (sum, f) => sum + f.size,
      0,
    );
    if (count + files.length > 3 || size > 3.5 * 1024 * 1024) {
      setError("حداکثر ۳ عکس و حجم عکس‌های جدید تا ۳.۵ مگابایت");
      return;
    }

    setError("");
    onAddedChange([
      ...added,
      ...files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    ]);
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">
        عکس‌ها ({count.toLocaleString("fa-IR")} از ۳)
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        {kept.map((url) => (
          <Thumb
            key={url}
            src={url}
            onRemove={() => onKeptChange(kept.filter((u) => u !== url))}
          />
        ))}
        {added.map((a) => (
          <Thumb
            key={a.url}
            src={a.url}
            onRemove={() => {
              URL.revokeObjectURL(a.url);
              onAddedChange(added.filter((x) => x.url !== a.url));
            }}
          />
        ))}
        {count < 3 && (
          <label className="flex size-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground focus-within:border-primary hover:border-primary">
            <ImagePlus className="size-5" />
            افزودن عکس
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={addFiles}
              className="sr-only"
            />
          </label>
        )}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
