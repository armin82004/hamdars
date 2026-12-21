import { pool } from "./db";

export type Listing = {
  id: number;
  title: string;
  description: string;
  price: string;
  contact: string;
  category: string;
  seller: string;
};

const select = `
  select l.id, l.title, l.description, l.price, l.contact,
         c.name as category, u.name as seller
  from listings l
  join categories c on c.id = l.category_id
  join "user" u on u.id = l.user_id`;

export async function getCategories() {
  const { rows } = await pool.query<{ id: number; name: string }>(
    "select id, name from categories order by id",
  );
  return rows;
}

export async function getListings(q = "", category = "") {
  const { rows } = await pool.query<Listing>(
    `${select}
     where ($1 = '' or l.title ilike '%' || $1 || '%' or l.description ilike '%' || $1 || '%')
       and ($2 = '' or c.name = $2)
     order by l.created_at desc
     limit 30`,
    [q, category],
  );
  return rows;
}

export async function getListing(id: number) {
  const { rows } = await pool.query<Listing>(`${select} where l.id = $1`, [id]);
  return rows[0];
}

export function formatPrice(price: string) {
  return Number(price) === 0
    ? "رایگان"
    : `${Number(price).toLocaleString("fa-IR")} تومان`;
}
