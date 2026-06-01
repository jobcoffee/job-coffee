import SiteHeader from "../_components/SiteHeader";
import SiteFooter from "../_components/SiteFooter";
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

  const mailto = `mailto:hi@job.coffee?subject=${encodeURIComponent(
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
            <a href={mailto}>hi@job.coffee</a>{" "}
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


        <hr className="rule" />

        <p className="small">
          Based in Calgary. Posting coffee jobs everywhere.
        </p>
        <SiteFooter />
      </div>
    </main>
  );
}
