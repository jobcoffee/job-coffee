import SiteHeader from "../_components/SiteHeader";
import SiteFooter from "../_components/SiteFooter";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          Hello internet user. This is the part where we explain ourselves.
        </p>

        <h1 className="h1">About job.coffee</h1>

        <hr className="rule" />

        <div className="box">
          <p style={{ marginTop: 0 }}>
            job.coffee is a small job board for people who work with coffee.
          </p>

          <p>
            Independent cafés. Roasters. Service techs. Coffee software. The jobs that keep your
            favourite places running.
          </p>

          <p>
            We like niche. We like simple. We like listings that are clear enough to print and tape
            to a bulletin board.
          </p>

          <p style={{ marginBottom: 0 }}>
            No feeds. No noise. Just jobs.
          </p>
        </div>

        <hr className="rule" />

        <h2 className="h2">What belongs here</h2>
        <ul className="small" style={{ marginTop: 6 }}>
          <li>Barista, café manager, roastery, green buying, wholesale</li>
          <li>Espresso machine techs, grinder techs, repair shops, parts</li>
          <li>Coffee POS / inventory / scheduling support roles</li>
          <li>Operations roles that directly support independent coffee</li>
        </ul>

        <h2 className="h2">What does not</h2>
        <ul className="small" style={{ marginTop: 6 }}>
          <li>Generic “sales rockstar” roles with no coffee connection</li>
          <li>Spam, scraping, or multi-post blasts</li>
          <li>Jobs with missing basics (location, type, how to apply)</li>
        </ul>

        <hr className="rule" />

        <p className="small">
          Employers: posting flow is coming soon. For now, email{" "}
          <a href="mailto:hi@job.coffee">hi@job.coffee</a> with the details.
        </p>
        <SiteFooter />
      </div>
    </main>
  );
}
