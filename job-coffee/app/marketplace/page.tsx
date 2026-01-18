import SiteHeader from "../_components/SiteHeader";

export const dynamic = "force-dynamic";

export default function MarketplacePage() {
  return (
    <main>
      <div className="container">
        <SiteHeader />

        <p className="kicker">
          Not a store (yet). More like the classifieds section for coffee equipment.
        </p>

        <h1 className="h1">Marketplace</h1>

        <p className="small">
          Soon, job.coffee will also list machines, parts, repairs, and supplies for independent
          coffee shops. The goal is simple: make it easier to keep great cafés running.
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
          <a href="mailto:market@job.coffee?subject=Marketplace%20listing%20(%20vendor%20%2F%20tech%20%2F%20parts%20)">
            market@job.coffee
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
      </div>
    </main>
  );
}
