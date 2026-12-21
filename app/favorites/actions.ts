"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

export async function setFavorite(listingId: number, save: boolean) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  await pool.query(
    save
      ? "insert into favorites (user_id, listing_id) values ($1, $2) on conflict do nothing"
      : "delete from favorites where user_id = $1 and listing_id = $2",
    [session.user.id, listingId],
  );
  revalidatePath(`/listings/${listingId}`);
  revalidatePath("/favorites");
}
