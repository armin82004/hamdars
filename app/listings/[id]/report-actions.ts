"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

const reasons = ["کلاهبرداری", "محتوای نامناسب", "اطلاعات نادرست"];

export async function reportListing(id: number, _: string, formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const reason = String(formData.get("reason"));
  if (!reasons.includes(reason)) return "دلیل گزارش رو انتخاب کن";

  await pool.query(
    `insert into reports (listing_id, user_id, reason) values ($1, $2, $3)
     on conflict (listing_id, user_id) do nothing`,
    [id, session.user.id, reason],
  );
  return "گزارشت ثبت شد";
}
