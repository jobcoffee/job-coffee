import SiteHeader from "../_components/SiteHeader";
import SiteFooter from "../_components/SiteFooter";
export const dynamic = "force-dynamic";

export default function MarketplacePage() {
  return (
    <main>
      <div className="container">
        <SiteHeader />
        
        <p className="kicker">
          A marketplace for independent coffee shops. Machines, parts, repairs, and supplies.
        </p>

        <h1 className="h1">Marketplace</h1>

        <p className="small">
          We’re building a curated directory of trusted vendors and service providers for
          independent cafés. If you sell or service coffee equipment, parts, or supplies, email us to
          be listed.
        </p>

        <hr className="rule" />

        <div className="box">
          <h2 className="h2" style={{ marginTop: 0 }}>
            What we want to list
          </h2>

          <ul className="small" style={{ marginTop: 6 }}>
            <li>
              <strong>Machines</strong> — espresso machines, grinders, brewers, batch, water systems
            </li>
            <li>
              <strong>Parts</strong> — OEM + aftermarket parts, gaskets, valves, pumps, boards
            </li>
            <li>
              <strong>Repairs</strong> — service techs, maintenance, installs, calibration
            </li>
            <li>
              <strong>Supplies</strong> — filters, cleaning, bar tools, smallwares, packaging
            </li>
          </ul>

          <h2 className="h2">What we’re not trying to be</h2>
          <ul className="small" style={{ marginTop: 6 }}>
            <li>A giant marketplace full of dropshipping</li>
            <li>Another spam directory</li>
            <li>A replacement for trusted local techs</li>
          </ul>

          <p className="small" style={{ marginBottom: 0 }}>
            Early version will be curated and low-volume (on purpose).
          </p>
        </div>

        <hr className="rule" />

        <h2 className="h2">Want to be listed?</h2>
        <p className="small">
          Email{" "}
          <a href="mailto:hi@job.coffee?subject=Marketplace%20listing%20(%20vendor%20%2F%20tech%20%2F%20parts%20)">
            hi@job.coffee
          </a>{" "}
          with:
        </p>
        <ul className="small" style={{ marginTop: 6 }}>
          <li>Your name / company</li>
          <li>City + service area</li>
          <li>What you sell or service</li>
          <li>Website / contact details</li>
          <li>Optional: brands you support (La Marzocco, Slayer, Nuova Simonelli, etc.)</li>
        </ul>

        <p className="kicker">Coming soon: listings, categories, and a “parts wanted” board.</p>
     <SiteFooter />

      </div>
    </main>
  );
}
