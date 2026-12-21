import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { getCategories } from "@/lib/listings"
import { ListingForm } from "./form"

export const metadata = { title: "ثبت آگهی" };

export default async function NewListingPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/login")

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-2xl font-bold">ثبت آگهی</h1>
      <ListingForm categories={await getCategories()} />
    </div>
  )
}