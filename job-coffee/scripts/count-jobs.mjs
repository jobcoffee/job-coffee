import "dotenv/config";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });
const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM "Job"`;
console.log("Jobs in DB:", count);
await sql.end();
