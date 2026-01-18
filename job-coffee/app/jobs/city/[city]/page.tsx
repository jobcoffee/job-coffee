import Link from "next/link";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import SiteHeader from "../../../_components/SiteHeader";


export const dynamic = "force-dynamic";

// Allowlist cities (expand anytime)
const CITIES: Record<string, { name: string; label: string }> = {
  calgary: { name: "Calgary", label: "Calgary, AB" },
  vancouver: { name: "Vancouver", label: "Vancouver, BC" },
  "new-york": { name: "New York", label: "New York, NY" },
};

function formatDate(d: any) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function JobsByCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cityConfig = CITIES[city];

  if (!cityConfig) notFound();

  const jobs = await sql`
    SELECT
      slug,
      title,
      "companyName",
      location,
      "isRemote",
      "jobType",
      COALESCE("postedAt","createdAt") as "sortDate"
    FROM "Job"
    WHERE status = 'PUBLISHED'
      AND (
        location ILIKE ${`%${cityConfig.name}%`}
        OR "isRemote" = true
      )
    ORDER BY COALESCE("postedAt","createdAt") DESC
    LIMIT 200
  `;

  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          Coffee jobs in {cityConfig.label}
        </p>

        <h1 className="h1">{cityConfig.name} coffee jobs</h1>

        <p className="small">
          Listings for cafés, roasters, service techs, and coffee-adjacent roles.
          Remote roles are included.
        </p>

        <hr className="rule" />

        {jobs.length === 0 ? (
          <div className="box">
            <div className="listingTitle">No published listings yet.</div>
            <div className="meta">
              Check back soon, or browse all{" "}
              <Link href="/jobs">coffee jobs</Link>.
            </div>
          </div>
        ) : (
          <section aria-label={`Jobs in ${cityConfig.name}`}>
            {jobs.map((j: any) => (
              <div key={j.slug} className="listing">
                <div className="listingTitle">
                  <Link href={`/jobs/${j.slug}`}>{j.title}</Link>{" "}
                  <span className="small">— {j.companyName}</span>
                </div>

                <div className="meta">
                  {j.location}
                  {j.isRemote ? " · Remote" : ""}
                  {j.jobType
                    ? ` · ${String(j.jobType)
                        .toLowerCase()
                        .replaceAll("_", "-")}`
                    : ""}
                  {j.sortDate ? ` · Posted ${formatDate(j.sortDate)}` : ""}
                </div>
              </div>
            ))}
          </section>
        )}

        <hr className="rule" />

        <p className="small">
          Also see: <Link href="/jobs">all coffee jobs</Link>
        </p>
      </div>
    </main>
  );
}
