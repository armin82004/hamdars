"use client";

import { useActionState, useState } from "react";
import { createListing } from "./actions";
import type { FormState } from "@/lib/listing-schema";
import { ImagePicker, type NewImage } from "@/components/image-picker";
import { LocationMap, type Point } from "@/components/location-map";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  categories: { id: number; name: string }[];
  action?: (state: FormState, formData: FormData) => Promise<FormState>;
  initial?: Record<string, string>;
  initialImages?: string[];
  submitLabel?: string;
};

export function ListingForm({
  categories,
  action = createListing,
  initial = {},
  initialImages = [],
  submitLabel = "ثبت آگهی",
}: Props) {
  const [state, formAction, pending] = useActionState(action, {
    error: "",
    values: initial,
  });
  const [kept, setKept] = useState(initialImages);
  const [added, setAdded] = useState<NewImage[]>([]);
  const [point, setPoint] = useState<Point | null>(
    initial.lat && initial.lng
      ? [Number(initial.lat), Number(initial.lng)]
      : null,
  );
  const [mapKey, setMapKey] = useState(0);
  const v = state.values;

  function submit(formData: FormData) {
    kept.forEach((url) => formData.append("keep", url));
    added.forEach((a) => formData.append("images", a.file));
    formAction(formData);
  }

  return (
    <form action={submit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">عنوان</Label>
        <Input
          id="title"
          name="title"
          defaultValue={v.title}
          minLength={3}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="category_id">دسته‌بندی</Label>
        <select
          key={v.category_id}
          id="category_id"
          name="category_id"
          defaultValue={v.category_id}
          className="h-9 w-full rounded-lg border border-input bg-card px-3 text-sm"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="price">قیمت به تومان (۰ یعنی رایگان)</Label>
        <Input
          id="price"
          name="price"
          type="number"
          min={0}
          defaultValue={v.price}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">توضیحات</Label>
        <Textarea
          id="description"
          name="description"
          rows={5}
          defaultValue={v.description}
          minLength={10}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact">راه تماس (شماره یا آیدی تلگرام)</Label>
        <Input
          id="contact"
          name="contact"
          defaultValue={v.contact}
          minLength={3}
          required
        />
      </div>

      <ImagePicker
        kept={kept}
        added={added}
        onKeptChange={setKept}
        onAddedChange={setAdded}
      />

      <div className="space-y-2">
        <Label htmlFor="address">محل تحویل (اختیاری)</Label>
        <Input
          id="address"
          name="address"
          defaultValue={v.address}
          maxLength={200}
          placeholder="مثلاً ورودی دانشکده‌ی مهندسی"
        />
        <p className="text-xs text-muted-foreground">
          روی نقشه کلیک کن. بهتره یک جای عمومی رو انتخاب کنی، نه خونه یا اتاقت.
        </p>
        <LocationMap key={mapKey} value={point} onChange={setPoint} />
        {point && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setPoint(null);
              setMapKey(mapKey + 1);
            }}
          >
            حذف موقعیت
          </Button>
        )}
        <input type="hidden" name="lat" value={point?.[0] ?? ""} />
        <input type="hidden" name="lng" value={point?.[1] ?? ""} />
      </div>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "صبر کنید..." : submitLabel}
      </Button>
    </form>
  );
}
