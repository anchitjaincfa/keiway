import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  { href: "/check", label: "Check eligibility" },
  { href: "/states", label: "State registry" },
  { href: "/calculator", label: "Cost planner" },
  { href: "/roadmap", label: "Import roadmap" },
  { href: "/resources", label: "Research" },
];

export function BrandMark() {
  return (
    <Link className="brand" href="/" aria-label="KeiWay home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>KeiWay</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="utility-shell">
          <span>Kei truck import research</span>
          <div>
            <Link href="/resources">Methodology</Link>
            <Link href="/ops">Data status</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
      <div className="nav-shell">
        <BrandMark />
        <nav className="site-nav" aria-label="Primary navigation">
          {nav.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="button button-small button-dark" href="/check">Start a plan</Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <BrandMark />
          <p className="footer-copy">A more legible path to owning a Japanese kei truck. Information, planning tools, and qualified next steps.</p>
          <p className="microcopy">KeiWay is informational only. Verify consequential decisions with qualified professionals and the relevant authorities.</p>
        </div>
        <div>
          <p className="footer-title">Explore</p>
          <Link href="/check">Eligibility check</Link>
          <Link href="/states">State registry</Link>
          <Link href="/calculator">Cost planner</Link>
          <Link href="/roadmap">Import roadmap</Link>
        </div>
        <div>
          <p className="footer-title">Trust center</p>
          <Link href="/resources">Methodology</Link>
          <Link href="/ops">Data freshness</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
      </div>
      <div className="footer-bottom"><span>Copyright 2026 KeiWay</span><span>Alpha. Illustrative data only.</span></div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="page-shell">{children}</main>;
}
