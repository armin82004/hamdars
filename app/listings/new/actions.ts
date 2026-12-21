"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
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

export type FormState = { error: string; values: Record<string, string> };

export async function createListing(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const values = Object.fromEntries(formData) as Record<string, string>;
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      error: "لطفاً همه‌ی فیلدها رو درست پر کن (توضیحات حداقل ۱۰ حرف)",
      values,
    };
  }

  const d = parsed.data;
  const { rows } = await pool.query(
    `insert into listings (user_id, category_id, title, description, price, contact)
     values ($1, $2, $3, $4, $5, $6) returning id`,
    [
      session.user.id,
      d.category_id,
      d.title,
      d.description,
      d.price,
      d.contact,
    ],
  );
  redirect(`/listings/${rows[0].id}`);
}
