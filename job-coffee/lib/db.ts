import postgres from "postgres";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in .env");
}

/**
 * Simple Postgres client for Neon
 * No ORM. No codegen. No drama.
 */
export const sql = postgres(process.env.DATABASE_URL, {
  ssl: "require",
  max: 5,
});
