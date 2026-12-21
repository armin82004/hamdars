import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getCategories, getListing } from "@/lib/listings";
import { pool } from "@/lib/db";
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

  const listing = await getListing(id);
  if (!listing || listing.user_id !== session.user.id) notFound();

  const { rows } = await pool.query(
    "select category_id from listings where id = $1",
    [id],
  );

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-2xl font-bold">ویرایش آگهی</h1>
      <ListingForm
        categories={await getCategories()}
        action={updateListing.bind(null, id)}
        initial={{
          title: listing.title,
          description: listing.description,
          price: listing.price,
          contact: listing.contact,
          category_id: String(rows[0].category_id),
          address: listing.address,
          lat: String(listing.lat ?? ""),
          lng: String(listing.lng ?? ""),
        }}
        initialImages={listing.images}
        submitLabel="ذخیره‌ی تغییرات"
      />
    </div>
  );
}
