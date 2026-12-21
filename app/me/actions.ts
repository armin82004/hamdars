"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { del } from "@vercel/blob";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return session.user.id;
}

export async function toggleSold(id: number) {
  const userId = await getUserId();
  await pool.query(
    `update listings set sold_at = case when sold_at is null then now() end
     where id = $1 and user_id = $2`,
    [id, userId],
  );
  revalidatePath("/me");
  revalidatePath(`/listings/${id}`);
}

export async function deleteListing(id: number, leave = false) {
  const userId = await getUserId();
  const { rows } = await pool.query<{ url: string }>(
    `select i.url from listing_images i
     join listings l on l.id = i.listing_id
     where l.id = $1 and l.user_id = $2`,
    [id, userId],
  );
  await pool.query("delete from listings where id = $1 and user_id = $2", [
    id,
    userId,
  ]);
  if (rows.length) await del(rows.map((r) => r.url));
  if (leave) redirect("/me");
  revalidatePath("/me");
}
