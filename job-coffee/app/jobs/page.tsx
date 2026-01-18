import Link from "next/link";
import { sql } from "@/lib/db";
import SiteHeader from "../_components/SiteHeader";

export const dynamic = "force-dynamic";

function formatDate(d: any) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function isNew(d: any) {
  if (!d) return false;
  const dt = new Date(d).getTime();
  const now = Date.now();
  const days = (now - dt) / (1000 * 60 * 60 * 24);
  return days <= 7;
}

export default async function JobsPage() {
  const jobs = await sql`
    SELECT
      slug,
      title,
      "companyName",
      location,
      "isRemote",
      "jobType",
      status,
      COALESCE("postedAt","createdAt") as "sortDate"
    FROM "Job"
    WHERE status = 'PUBLISHED'
    ORDER BY COALESCE("postedAt","createdAt") DESC
    LIMIT 200
  `;

  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          Classifieds for independent coffee people. Minimal. Practical. A little bit 2005.
        </p>

        <h1 className="h1">Jobs</h1>
        <p className="small">{jobs.length} published listings</p>

        <hr className="rule" />

        {jobs.length === 0 ? (
          <div className="box">
            <div className="listingTitle">No published listings yet.</div>
            <div className="meta">
              (Admin: publish one job to make it appear here.)
            </div>
          </div>
        ) : (
          <section aria-label="Job listings">
            {jobs.map((j: any) => {
              const date = formatDate(j.sortDate);
              const fresh = isNew(j.sortDate);

              return (
                <div key={j.slug} className="listing">
                  <div className="listingTitle">
                    <Link href={`/jobs/${j.slug}`}>{j.title}</Link>{" "}
                    <span className="small">— {j.companyName}</span>
                    {fresh ? <span className="badge">new</span> : null}
                  </div>

                  <div className="meta">
                    {j.location}
                    {j.isRemote ? " · Remote" : ""}
                    {j.jobType ? ` · ${String(j.jobType).toLowerCase().replaceAll("_", "-")}` : ""}
                    {date ? ` · Posted ${date}` : ""}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        <hr className="rule" />

        <p className="small">
          Employers: email{" "}
          <a href="mailto:post@job.coffee">post@job.coffee</a> to post a listing.
        </p>
<hr className="rule" />

<p className="small">
  Browse by city:{" "}
  <Link href="/jobs/city/calgary">Calgary</Link> ·{" "}
  <Link href="/jobs/city/vancouver">Vancouver</Link> ·{" "}
  <Link href="/jobs/city/new-york">New York</Link>
</p>

      </div>
    </main>
  );
}
