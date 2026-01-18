import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="brand">
        <Link href="/">job.coffee</Link>
      </div>

      <nav className="nav" aria-label="Site navigation">
        <Link href="/jobs">Jobs</Link>
        <Link href="/marketplace">Marketplace</Link>
        <Link href="/post">Post a job</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}

