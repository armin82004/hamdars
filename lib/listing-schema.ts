import { z } from "zod";

const coordinate = (max: number) =>
  z.preprocess(
    (v) => (v === "" ? undefined : v),
    z.coerce.number().min(-max).max(max).optional(),
  );

export const listingSchema = z.object({
  title: z.string().trim().min(3).max(100),
  description: z.string().trim().min(10).max(2000),
  price: z.coerce.number().int().min(0).max(1_000_000_000),
  category_id: z.coerce.number().int().positive(),
  contact: z.string().trim().min(3).max(100),
  address: z.string().trim().max(200),
  lat: coordinate(90),
  lng: coordinate(180),
});

export type FormState = { error: string; values: Record<string, string> };
