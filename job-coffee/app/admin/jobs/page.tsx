import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { sql } from "@/lib/db";
import SiteHeader from "../../_components/SiteHeader";
import SiteFooter from "../../_components/SiteFooter";

export const dynamic = "force-dynamic";

function requireAdmin(token?: string) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) throw new Error("ADMIN_TOKEN is not set in .env");
  if (!token || token !== expected) notFound();
}

async function updateStatus(slug: string, status: "PUBLISHED" | "PENDING") {
  "use server";
  await sql`
    UPDATE "Job"
    SET status = ${status},
        "updatedAt" = NOW(),
        "postedAt" = CASE
          WHEN ${status} = 'PUBLISHED' AND "postedAt" IS NULL THEN NOW()
          ELSE "postedAt"
        END
    WHERE slug = ${slug}
  `;
}

export default async function AdminJobsPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  requireAdmin(token);

  const jobs = await sql`
    SELECT slug, title, "companyName", location, "isRemote", "jobType", status
    FROM "Job"
    ORDER BY COALESCE("postedAt","createdAt") DESC
    LIMIT 200
  `;

  return (
    <main>
      <div className="container">
        <SiteHeader />
        

        <p className="kicker">Admin · publish queue</p>
        <h1 className="h1">Jobs</h1>
        <hr className="rule" />

        {jobs.map((j: any) => (
          <div key={j.slug} className="listing">
            <div className="listingTitle">
              <Link href={`/jobs/${j.slug}`}>{j.title}</Link>{" "}
              <span className="small">— {j.companyName}</span>
              <span className="badge">{j.status}</span>
            </div>

            <div className="meta">
              {j.location}
              {j.isRemote ? " · Remote" : ""}
              {j.jobType ? ` · ${String(j.jobType).toLowerCase().replaceAll("_", "-")}` : ""}
            </div>

            <div className="meta" style={{ marginTop: 10 }}>
              {j.status === "PUBLISHED" ? (
                <form
                  action={async () => {
                    "use server";
                    await updateStatus(j.slug, "PENDING");
                    redirect(`/admin/jobs?token=${encodeURIComponent(token ?? "")}`);
                  }}
                >
                  <button type="submit">Unpublish</button>
                </form>
              ) : (
                <form
                  action={async () => {
                    "use server";
                    await updateStatus(j.slug, "PUBLISHED");
                    redirect(`/admin/jobs?token=${encodeURIComponent(token ?? "")}`);
                  }}
                >
                  <button type="submit" style={{ fontWeight: 700 }}>
                    Publish
                  </button>
                </form>
              )}
            </div>
          </div>
        ))}
        <SiteFooter />
      </div>
    </main>
  );
}
