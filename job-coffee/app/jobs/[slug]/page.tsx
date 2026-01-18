import Link from "next/link";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import SiteHeader from "../../_components/SiteHeader";

export const dynamic = "force-dynamic";

function formatDate(d: any) {
  if (!d) return null;
  const date = new Date(d);
  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatJobType(jobType?: string | null) {
  if (!jobType) return null;
  // "FULL_TIME" -> "Full time"
  const t = String(jobType).toLowerCase().replaceAll("_", " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const rows = await sql`
    SELECT
      slug,
      title,
      "companyName",
      location,
      "isRemote",
      "jobType",
      description,
      "howToApply",
      "postedAt",
      "createdAt"
    FROM "Job"
    WHERE slug = ${slug}
      AND status = 'PUBLISHED'
    LIMIT 1
  `;

  const job = rows[0] as any | undefined;
  if (!job) return notFound();

  const posted = formatDate(job.postedAt ?? job.createdAt);
  const jobType = formatJobType(job.jobType);

  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          <Link href="/jobs">← Back to listings</Link>
        </p>

        <h1 className="h1">{job.title}</h1>

        <div className="metaRow small">
          <span style={{ fontWeight: 700, color: "var(--ink)" }}>{job.companyName}</span>
          <span className="sep">·</span>
          <span>{job.location}</span>
          {job.isRemote ? (
            <>
              <span className="sep">·</span>
              <span>Remote</span>
            </>
          ) : null}
          {jobType ? (
            <>
              <span className="sep">·</span>
              <span>{jobType}</span>
            </>
          ) : null}
        </div>

        {posted ? <p className="small">Posted {posted}</p> : null}

        <hr className="rule" />

        <section aria-label="Job description">
          <h2 className="h2">The role</h2>

          <div className="prose" style={{ whiteSpace: "pre-wrap" }}>
            {job.description ?? "No description yet."}
          </div>
        </section>

        <hr className="rule" />

        <section aria-label="How to apply">
          <h2 className="h2">How to apply</h2>

          <div className="box" style={{ whiteSpace: "pre-wrap" }}>
            {job.howToApply ?? "No application instructions provided."}
          </div>

          <p className="kicker">
            Tip: a short note beats a long cover letter.
          </p>

          <p className="small">
            (Applications through job.coffee are coming soon. For now, follow the instructions
            above.)
          </p>
        </section>

        <hr className="rule" />

        <p className="small">
          Permalink: <code>/jobs/{job.slug}</code>
        </p>

        <p className="small">
          <Link href="/jobs">← Back to all jobs</Link>
        </p>
      </div>
    </main>
  );
}
