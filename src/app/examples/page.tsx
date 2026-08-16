import Link from "next/link";
import { ExampleVehicleExplorer } from "@/components/examples/ExampleVehicleExplorer";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";

export default function ExamplesPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="hero-copy">
          <p className="eyebrow">Vehicle criteria, not inventory</p><h1>Build a sourcing brief before you browse.</h1>
          <p className="hero-intro">Translate a real use case into questions, constraints, and evidence requests. Every card is deliberately generic and illustrative.</p>
          <div className="hero-actions"><Link className="button" href="/check">Check the federal gate</Link><Link className="button button-secondary" href="/plan">Open saved plan</Link></div>
        </div>
        <div className="hero-aside"><p className="small-label">Why this is not a marketplace</p><p>KeiWay does not list vehicles, take deposits, show seller inventory, or promise a registration outcome.</p></div>
      </section>
      <section className="page-section"><DisclosureNotice title="First, verify the production month" variant="caution">The federal 25-year question is assessed by production month. A card labelled “October 2000 or earlier” is a planning prompt, not evidence for any particular vehicle.</DisclosureNotice></section>
      <section className="page-section"><ExampleVehicleExplorer /></section>
      <section className="page-section split-callout">
        <div><p className="section-eyebrow">Ready for a more concrete brief?</p><h2>Keep high-stakes questions in one place.</h2></div>
        <div><p>Your local plan can hold an intended state, use case, saved illustrative criteria, and a lightweight checklist. It stays in this browser unless you choose to contact someone.</p><Link className="text-link" href="/plan">Build a browser-local plan <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>
  );
}
