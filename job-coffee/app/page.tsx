import Link from "next/link";
import { sql } from "@/lib/db";
import SiteHeader from "./_components/SiteHeader";

export default async function HomePage() {
  // DEV NOTE:
  // You're seeding jobs as PENDING right now.
  // Once you add publishing, switch this back to WHERE status = 'PUBLISHED'
  const jobs = await sql`
    SELECT slug, title, "companyName", location, "isRemote"
    FROM "Job"
    ORDER BY COALESCE("postedAt", "createdAt") DESC
    LIMIT 8
  `;

  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          An independent job board for the coffee industry. 
        </p>
<p className="small">
   Built in Calgary. Listing coffee jobs from around the world.
</p>


        <h1 className="h1">Coffee jobs for coffee people.</h1>

        <p className="small">
          No algorithms. No feeds. No easy apply.

          Just coffee jobs.
        </p>

        <hr className="rule" />

        <section>
          <div className="h2">
            Recent listings
        
          </div>

          {jobs.length === 0 ? (
            <div className="box">
              <div className="listingTitle">No listings yet.</div>
              <div className="meta">
                Add one in Prisma Studio or run the seed script again.
              </div>
            </div>
          ) : (
            <div>
              {jobs.map((j: any) => (
                <div key={j.slug} className="listing">
                  <div className="listingTitle">
                    <Link href={`/jobs/${j.slug}`}>{j.title}</Link>{" "}
                    <span className="small">— {j.companyName}</span>
                  </div>
                  <div className="meta">
                    {j.location}
                    {j.isRemote ? " · Remote" : ""}
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="kicker" style={{ marginTop: 14 }}>
            <Link href="/jobs">Browse all jobs →</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
