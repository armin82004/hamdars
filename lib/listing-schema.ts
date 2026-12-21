import { z } from "zod";

export const listingSchema = z.object({
  title: z.string().trim().min(3).max(100),
  description: z.string().trim().min(10).max(2000),
  price: z.coerce.number().int().min(0).max(1_000_000_000),
  category_id: z.coerce.number().int().positive(),
  contact: z.string().trim().min(3).max(100),
});

export type FormState = { error: string; values: Record<string, string> };
