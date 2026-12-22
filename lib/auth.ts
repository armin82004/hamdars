import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { pool } from "./db";
import { sendResetEmail } from "./email";

export const auth = betterAuth({
  database: pool,
  emailAndPassword: {
    enabled: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      after(() => sendResetEmail(user.email, url));
    },
  },
  rateLimit: { storage: "database" },
  plugins: [nextCookies()],
});
