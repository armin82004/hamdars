import { pool } from "./db";

export type Listing = {
  id: number;
  user_id: string;
  title: string;
  description: string;
  price: string;
  contact: string;
  address: string;
  lat: number | null;
  lng: number | null;
  category: string;
  seller: string;
  sold: boolean;
  created_at: Date;
  images: string[];
};

const select = `
  select l.id, l.user_id, l.title, l.description, l.price, l.contact, l.address, l.lat, l.lng,
         l.created_at, c.name as category, u.name as seller, l.sold_at is not null as sold,
         array(select url from listing_images i where i.listing_id = l.id order by i.id) as images
  from listings l
  join categories c on c.id = l.category_id
  join "user" u on u.id = l.user_id`;

export const sorts = {
  new: { label: "جدیدترین", sql: "l.created_at desc, l.id desc" },
  cheap: { label: "ارزان‌ترین", sql: "l.price asc, l.id desc" },
  expensive: { label: "گران‌ترین", sql: "l.price desc, l.id desc" },
};

export type SortKey = keyof typeof sorts;

export async function getCategories() {
  const { rows } = await pool.query<{ id: number; name: string }>(
    "select id, name from categories order by id",
  );
  return rows;
}

export async function getListings(
  q = "",
  category = "",
  limit = 30,
  offset = 0,
  sort: SortKey = "new",
) {
  const { rows } = await pool.query<Listing>(
    `${select}
     where l.sold_at is null
       and ($1 = '' or l.title ilike '%' || $1 || '%' or l.description ilike '%' || $1 || '%')
       and ($2 = '' or c.name = $2)
     order by ${sorts[sort].sql}
     limit $3 offset $4`,
    [q, category, limit, offset],
  );
  return rows;
}

export async function getUserListings(userId: string) {
  const { rows } = await pool.query<Listing>(
    `${select} where l.user_id = $1 order by l.created_at desc`,
    [userId],
  );
  return rows;
}

export async function getListing(id: number) {
  const { rows } = await pool.query<Listing>(`${select} where l.id = $1`, [id]);
  return rows[0];
}

export async function getFavorites(userId: string) {
  const { rows } = await pool.query<Listing>(
    `${select} join favorites f on f.listing_id = l.id
     where f.user_id = $1 order by f.created_at desc`,
    [userId],
  );
  return rows;
}

export async function isFavorite(userId: string, listingId: number) {
  const { rowCount } = await pool.query(
    "select 1 from favorites where user_id = $1 and listing_id = $2",
    [userId, listingId],
  );
  return Boolean(rowCount);
}

export async function getHomeStats() {
  const { rows } = await pool.query<{
    active: number;
    sold: number;
    users: number;
  }>(
    `select
       (select count(*) from listings where sold_at is null)::int as active,
       (select count(*) from listings where sold_at is not null)::int as sold,
       (select count(*) from "user")::int as users`,
  );
  return rows[0];
}

export async function getCategoryCounts() {
  const { rows } = await pool.query<{ name: string; count: number }>(
    `select c.name, count(l.id) filter (where l.sold_at is null)::int as count
     from categories c left join listings l on l.category_id = c.id
     group by c.id order by c.id`,
  );
  return rows;
}

export function formatPrice(price: string) {
  return Number(price) === 0
    ? "رایگان"
    : `${Number(price).toLocaleString("fa-IR")} تومان`;
}
