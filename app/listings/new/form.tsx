"use client";

import { useActionState } from "react";
import { createListing } from "./actions";
import type { FormState } from "@/lib/listing-schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function checkImages(e: React.ChangeEvent<HTMLInputElement>) {
  const files = Array.from(e.target.files ?? []);
  const size = files.reduce((sum, f) => sum + f.size, 0);
  const bad = files.length > 3 || size > 3.5 * 1024 * 1024;
  e.target.setCustomValidity(bad ? "حداکثر ۳ عکس با حجم کل ۳.۵ مگابایت" : "");
  e.target.reportValidity();
}

type Props = {
  categories: { id: number; name: string }[];
  action?: (state: FormState, formData: FormData) => Promise<FormState>;
  initial?: Record<string, string>;
  submitLabel?: string;
  withImages?: boolean;
};

export function ListingForm({
  categories,
  action = createListing,
  initial = {},
  submitLabel = "ثبت آگهی",
  withImages = true,
}: Props) {
  const [state, formAction, pending] = useActionState(action, {
    error: "",
    values: initial,
  });
  const v = state.values;

  return (
    <form action={formAction} className="space-y-4">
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
      {withImages && (
        <div className="space-y-2">
          <Label htmlFor="images">عکس‌ها (تا ۳ تا)</Label>
          <Input
            id="images"
            name="images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={checkImages}
          />
        </div>
      )}

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "صبر کنید..." : submitLabel}
      </Button>
    </form>
  );
}
