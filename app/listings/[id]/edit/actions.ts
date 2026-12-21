"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { listingSchema, type FormState } from "@/lib/listing-schema";

export async function updateListing(
  id: number,
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const values = Object.fromEntries(formData) as Record<string, string>;
  const parsed = listingSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "فیلدها رو درست پر کن", values };
  }

  const d = parsed.data;
  await pool.query(
    `update listings
     set title = $1, description = $2, price = $3, category_id = $4, contact = $5
     where id = $6 and user_id = $7`,
    [
      d.title,
      d.description,
      d.price,
      d.category_id,
      d.contact,
      id,
      session.user.id,
    ],
  );
  redirect(`/listings/${id}`);
}
