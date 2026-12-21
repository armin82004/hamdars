"use client";

import { useActionState } from "react";
import { createListing } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ListingForm({
  categories,
}: {
  categories: { id: number; name: string }[];
}) {
  const [state, action, pending] = useActionState(createListing, {
    error: "",
    values: {},
  });
  const v = state.values;

  return (
    <form action={action} className="space-y-4">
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

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "در حال ثبت..." : "ثبت آگهی"}
      </Button>
    </form>
  );
}
