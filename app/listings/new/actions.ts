"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { put } from "@vercel/blob";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

const schema = z.object({
  title: z.string().trim().min(3).max(100),
  description: z.string().trim().min(10).max(2000),
  price: z.coerce.number().int().min(0).max(1_000_000_000),
  category_id: z.coerce.number().int().positive(),
  contact: z.string().trim().min(3).max(100),
});

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export type FormState = { error: string; values: Record<string, string> };

export async function createListing(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const files = formData
    .getAll("images")
    .filter((f): f is File => f instanceof File && f.size > 0);
  formData.delete("images");

  const values = Object.fromEntries(formData) as Record<string, string>;
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      error: "فیلدها رو درست پر کن و عکس‌ها رو دوباره انتخاب کن",
      values,
    };
  }

  const size = files.reduce((sum, f) => sum + f.size, 0);
  if (
    files.length > 3 ||
    size > 3.5 * 1024 * 1024 ||
    files.some((f) => !types[f.type])
  ) {
    return {
      error: "حداکثر ۳ عکس (jpg، png یا webp) با حجم کل ۳.۵ مگابایت",
      values,
    };
  }

  const blobs = await Promise.all(
    files.map((f) =>
      put(`listings/${crypto.randomUUID()}.${types[f.type]}`, f, {
        access: "public",
      }),
    ),
  );

  const d = parsed.data;
  const { rows } = await pool.query(
    `with l as (
       insert into listings (user_id, category_id, title, description, price, contact)
       values ($1, $2, $3, $4, $5, $6) returning id
     ), i as (
       insert into listing_images (listing_id, url)
       select l.id, url from l, unnest($7::text[]) as url
     )
     select id from l`,
    [
      session.user.id,
      d.category_id,
      d.title,
      d.description,
      d.price,
      d.contact,
      blobs.map((b) => b.url),
    ],
  );
  redirect(`/listings/${rows[0].id}`);
}
