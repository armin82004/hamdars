"use server";

import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";
import { requireAdmin } from "@/lib/admin";
import { pool } from "@/lib/db";

export async function dismissReports(listingId: number) {
  await requireAdmin();
  await pool.query("delete from reports where listing_id = $1", [listingId]);
  revalidatePath("/admin");
}

export async function removeListing(listingId: number) {
  await requireAdmin();
  const { rows } = await pool.query<{ url: string }>(
    "select url from listing_images where listing_id = $1",
    [listingId],
  );
  await pool.query("delete from listings where id = $1", [listingId]);
  if (rows.length) await del(rows.map((r) => r.url));
  revalidatePath("/admin");
}
