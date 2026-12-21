import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { getCategories } from "@/lib/listings";
import { ListingForm } from "../../new/form";
import { updateListing } from "./actions";

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) notFound();

  const { rows } = await pool.query(
    `select title, description, price, category_id, contact
     from listings where id = $1 and user_id = $2`,
    [id, session.user.id],
  );
  if (!rows[0]) notFound();

  const initial = Object.fromEntries(
    Object.entries(rows[0]).map(([key, value]) => [key, String(value)]),
  );

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-2xl font-bold">ویرایش آگهی</h1>
      <ListingForm
        categories={await getCategories()}
        action={updateListing.bind(null, id)}
        initial={initial}
        submitLabel="ذخیره‌ی تغییرات"
        withImages={false}
      />
    </div>
  );
}
