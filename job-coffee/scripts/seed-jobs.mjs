import "dotenv/config";
import postgres from "postgres";
import { randomUUID } from "node:crypto";


const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });

const jobs = [
  {
    slug: "barista-monogram-calgary",
    title: "Barista",
    companyName: "Monogram Coffee",
    location: "Calgary, AB",
    isRemote: false,
    jobType: "PART_TIME",
    description:
      "Dial-in, service, and maintain bar standards.\n\nResponsibilities:\n- Espresso and filter prep\n- Customer service\n- Opening/closing duties\n\nSpecialty coffee experience is a plus.",
    howToApply: "Email a short note + resume to hiring@monogram.example",
    status: "PENDING",
  },
  {
    slug: "cafe-manager-edmonton",
    title: "Café Manager",
    companyName: "Independent Coffee Co.",
    location: "Edmonton, AB",
    isRemote: false,
    jobType: "FULL_TIME",
    description:
      "Lead day-to-day café operations: scheduling, training, inventory, and customer experience.\n\nYou should be comfortable coaching baristas and keeping service standards tight.",
    howToApply: "Apply with resume at https://independentcoffee.example/careers",
    status: "PENDING",
  },
  {
    slug: "espresso-tech-vancouver",
    title: "Espresso Machine Technician (Field)",
    companyName: "BrewCare Service",
    location: "Vancouver, BC",
    isRemote: false,
    jobType: "FULL_TIME",
    description:
      "Repair and maintain commercial espresso machines and grinders.\n\nRequirements:\n- Mechanical aptitude\n- Driver’s license\n- Comfortable on-site with customers",
    howToApply: "Apply at https://brewcare.example/tech-jobs",
    status: "PENDING",
  },
  {
    slug: "roastery-assistant-calgary",
    title: "Roastery Production Assistant",
    companyName: "Prairie Roasters",
    location: "Calgary, AB",
    isRemote: false,
    jobType: "FULL_TIME",
    description:
      "Support production: bagging, labeling, order prep, and basic QC checks.\n\nThis role is hands-on and physical. Attention to detail matters.",
    howToApply: "Email ops@prairieroasters.example with your resume",
    status: "PENDING",
  },
  {
    slug: "coffee-support-remote-canada",
    title: "Customer Support Specialist (Coffee POS)",
    companyName: "CupStack",
    location: "Remote (Canada)",
    isRemote: true,
    jobType: "FULL_TIME",
    description:
      "Support cafés using our POS + inventory tools.\n\nYou’ll troubleshoot issues, write clear help docs, and work with product/engineering.",
    howToApply: "Apply at https://cupstack.example/careers",
    status: "PENDING",
  },
];

for (const j of jobs) {
  const id = randomUUID();

  await sql`
    INSERT INTO "Job"
  (id, slug, title, "companyName", location, "isRemote", "jobType",
   description, "howToApply", status, "createdAt", "updatedAt")
VALUES
  (${id}, ${j.slug}, ${j.title}, ${j.companyName}, ${j.location}, ${j.isRemote}, ${j.jobType},
   ${j.description}, ${j.howToApply}, ${j.status}, NOW(), NOW())

    ON CONFLICT (slug) DO NOTHING
  `;
}

const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM "Job"`;
console.log("Seed complete. Jobs in DB:", count);

await sql.end();
