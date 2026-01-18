import SiteHeader from "../_components/SiteHeader";

export const dynamic = "force-dynamic";

export default function PostJobPage() {
  const subject = "Job posting — job.coffee";
  const body = `Hello job.coffee,

Please post this listing:

1) Company name:
2) Company website:
3) Job title:
4) Location (city, country):
5) Remote? (yes/no):
6) Job type (full-time / part-time / contract):
7) Pay range (preferred):
8) Schedule expectations (hours/week, weekends, etc.):
9) Description (plain language):
10) How to apply (email/link + what to send):
11) Optional: logo URL

Thanks,
`;

  const mailto = `mailto:post@job.coffee?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          Employers — this is the low-tech era of job.coffee. It’s on purpose.
        </p>

        <h1 className="h1">Post a job</h1>

        <p className="small">
          For now, postings are manual. Email the details and we’ll format it like a proper
          classified.
        </p>

        <hr className="rule" />

        <div className="box">
          <p>
            Send your posting to{" "}
            <a href={mailto}>post@job.coffee</a>{" "}
            <span className="small">(opens a pre-filled email)</span>
          </p>

          <h2 className="h2">What to include</h2>
          <ul className="small">
            <li>Company name + website</li>
            <li>Job title</li>
            <li>Location (and whether it’s remote)</li>
            <li>Job type</li>
            <li>Pay range (strongly preferred)</li>
            <li>Clear description</li>
            <li>How to apply</li>
          </ul>

          <p className="small">
            We may lightly edit for clarity and formatting. Turnaround is usually 1–2 business days.
          </p>
<p className="small">
  Free during beta.
</p>

        </div>
<div className="box" style={{ marginTop: 24 }}>
  <h2 className="h2" style={{ marginTop: 0 }}>
    Vendors & services
  </h2>

  <p className="small">
    We’re working on a marketplace for coffee equipment, parts, repairs, and services —
    especially for independent cafés.
  </p>

  <p className="small">
    If you run a service business (technician, parts supplier, equipment refurbisher, etc.)
    and want to be listed when this launches, email{" "}
    <a
      href={`mailto:market@job.coffee?subject=${encodeURIComponent(
        "Marketplace listing — job.coffee"
      )}&body=${encodeURIComponent(`Hello job.coffee,

I’m interested in listing a business in your upcoming marketplace.

Business name:
Website:
City / region served:
What we do (short description):
Contact email:

Thanks,
`)}`}
    >
      market@job.coffee
    </a>
    .
  </p>

  <p className="small">
    No storefronts, no drop-shipping, no mass listings — just useful services.
  </p>
</div>

        <hr className="rule" />

        <p className="small">
          Based in Calgary. Posting coffee jobs everywhere.
        </p>
      </div>
    </main>
  );
}
