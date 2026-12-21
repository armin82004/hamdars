"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { del } from "@vercel/blob";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { listingSchema, type FormState } from "@/lib/listing-schema";
import { getFiles, imageError, uploadImages, validFiles } from "@/lib/upload";

export async function updateListing(
  id: number,
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const files = getFiles(formData);
  const keep = formData.getAll("keep").map(String);
  formData.delete("images");
  formData.delete("keep");

  const values = Object.fromEntries(formData) as Record<string, string>;
  const parsed = listingSchema.safeParse(values);
  if (!parsed.success) return { error: "فیلدها رو درست پر کن", values };

  const owned = await pool.query(
    "select 1 from listings where id = $1 and user_id = $2",
    [id, session.user.id],
  );
  if (!owned.rowCount) redirect("/me");

  const { rows } = await pool.query<{ url: string }>(
    "select url from listing_images where listing_id = $1",
    [id],
  );
  const removed = rows.map((r) => r.url).filter((url) => !keep.includes(url));
  if (!validFiles(files, rows.length - removed.length))
    return { error: imageError, values };

  const urls = await uploadImages(files);
  const d = parsed.data;
  const client = await pool.connect();
  try {
    await client.query("begin");
    await client.query(
      `update listings
       set title = $1, description = $2, price = $3, category_id = $4, contact = $5,
           address = $6, lat = $7, lng = $8
       where id = $9`,
      [
        d.title,
        d.description,
        d.price,
        d.category_id,
        d.contact,
        d.address,
        d.lat ?? null,
        d.lng ?? null,
        id,
      ],
    );
    await client.query(
      "delete from listing_images where listing_id = $1 and url = any($2)",
      [id, removed],
    );
    await client.query(
      "insert into listing_images (listing_id, url) select $1, unnest($2::text[])",
      [id, urls],
    );
    await client.query("commit");
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }

  if (removed.length) await del(removed);
  redirect(`/listings/${id}`);
}
