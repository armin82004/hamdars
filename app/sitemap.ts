import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { pool } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = process.env.BETTER_AUTH_URL!;
  const { rows } = await pool.query<{ id: number; created_at: Date }>(
    "select id, created_at from listings where sold_at is null order by created_at desc limit 1000",
  );

  return [
    { url: base },
    { url: `${base}/listings` },
    ...rows.map((r) => ({
      url: `${base}/listings/${r.id}`,
      lastModified: r.created_at,
    })),
  ];
}
