import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { pool } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { dismissReports, removeListing } from "./actions";

export default async function AdminPage() {
  await requireAdmin();

  const { rows } = await pool.query<{
    id: number;
    title: string;
    count: number;
    reasons: string;
  }>(
    `select l.id, l.title, count(*)::int as count,
            string_agg(distinct r.reason, '، ') as reasons
     from reports r join listings l on l.id = r.listing_id
     group by l.id
     order by count desc`,
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">گزارش‌ها</h1>
      {rows.length === 0 && (
        <p className="text-muted-foreground">گزارشی نیست.</p>
      )}
      {rows.map((r) => (
        <div
          key={r.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4"
        >
          <div>
            <Link
              href={`/listings/${r.id}`}
              className="font-bold hover:text-primary"
            >
              {r.title}
            </Link>
            <p className="text-sm text-muted-foreground">
              {r.count.toLocaleString("fa-IR")} گزارش: {r.reasons}
            </p>
          </div>
          <div className="flex gap-2">
            <form action={dismissReports.bind(null, r.id)}>
              <Button type="submit" variant="outline">
                رد گزارش
              </Button>
            </form>
            <form action={removeListing.bind(null, r.id)}>
              <Button type="submit" variant="destructive">
                حذف آگهی
              </Button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
