"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { listingSchema, type FormState } from "@/lib/listing-schema";
import { getFiles, imageError, uploadImages, validFiles } from "@/lib/upload";

const DAILY_LIMIT = 5;

export async function createListing(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const files = getFiles(formData);
  formData.delete("images");

  const values = Object.fromEntries(formData) as Record<string, string>;
  const parsed = listingSchema.safeParse(values);
  if (!parsed.success) return { error: "فیلدها رو درست پر کن", values };
  if (!validFiles(files)) return { error: imageError, values };

  const recent = await pool.query<{ count: number }>(
    `select count(*)::int as count from listings
     where user_id = $1 and created_at > now() - interval '24 hours'`,
    [session.user.id],
  );
  if (recent.rows[0].count >= DAILY_LIMIT) {
    return {
      error: "در ۲۴ ساعت گذشته ۵ آگهی ثبت کردی. بعداً دوباره امتحان کن.",
      values,
    };
  }

  const urls = await uploadImages(files);
  const d = parsed.data;
  const { rows } = await pool.query(
    `with l as (
       insert into listings (user_id, category_id, title, description, price, contact, address, lat, lng)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9) returning id
     ), i as (
       insert into listing_images (listing_id, url)
       select l.id, url from l, unnest($10::text[]) as url
     )
     select id from l`,
    [
      session.user.id,
      d.category_id,
      d.title,
      d.description,
      d.price,
      d.contact,
      d.address,
      d.lat ?? null,
      d.lng ?? null,
      urls,
    ],
  );
  redirect(`/listings/${rows[0].id}`);
}
