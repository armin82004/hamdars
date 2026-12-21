import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "./auth";

export async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  const admins = (process.env.ADMIN_USER_IDS ?? "").split(",");
  if (!session || !admins.includes(session.user.id)) notFound();
}
