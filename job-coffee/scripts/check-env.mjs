import "dotenv/config";
console.log("loaded:", !!process.env.DATABASE_URL);
if (process.env.DATABASE_URL) {
  console.log("starts:", process.env.DATABASE_URL.slice(0, 25) + "...");
}
