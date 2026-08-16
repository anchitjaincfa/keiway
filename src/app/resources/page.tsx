import Link from "next/link";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";
import { TrustPrinciples } from "@/components/trust/TrustPrinciples";

const methods = [
  ["Start at the primary source", "We prioritize relevant government or authority materials, then retain enough context to distinguish import, title, registration, road use, and local questions."],
  ["Record what is known", "Each record should name its evidence class, reviewer role, reviewed date, confidence, next review, and a route for correction."],
  ["Keep outcomes conditional", "Rules and quotes can change. KeiWay shows stated assumptions, missing facts, and escalation points rather than turning uncertainty into certainty."],
];
const glossary = [
  ["Production month", "The month a vehicle was manufactured. It is not interchangeable with the model year printed in a listing."],
  ["Title path", "The state-level process for establishing vehicle ownership records; it is distinct from registration or road permission."],
  ["Road-use posture", "A concise description of whether and where a vehicle may be allowed to operate, subject to state and local limits."],
  ["Quote-required item", "A cost input that should be confirmed with a qualified provider rather than treated as a live price."],
];

export default function ResourcesPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="hero-copy"><p className="eyebrow">Methodology and decision literacy</p><h1>See how the plan earns its caution.</h1><p className="hero-intro">KeiWay is designed to make uncertainty legible—not to paper over it with marketplace language or authoritative-sounding shortcuts.</p></div>
        <div className="hero-aside"><p className="small-label">Alpha research scope</p><p>The registry is an illustrative subset, not a claim of nationwide or continuously updated coverage.</p></div>
      </section>
      <section className="page-section"><DisclosureNotice title="Research is not legal or professional advice" variant="caution">KeiWay explains a research method and planning questions. Verify consequential import, title, registration, customs, tax, insurance, and road-use decisions with the relevant authority or qualified professional.</DisclosureNotice></section>
      <section className="page-section"><TrustPrinciples /></section>
      <section className="page-section">
        <div className="section-heading"><div><p className="section-eyebrow">Method</p><h2>What a responsible state record needs.</h2></div><p className="section-intro">A useful record separates questions that are often incorrectly combined in a single “street legal” claim.</p></div>
        <div className="card-grid method-grid">{methods.map(([title, copy], index) => <article className="trust-card" key={title}><span className="trust-card-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="method-checklist"><h3>Minimum research fields</h3><ul><li>Import eligibility explanation and production-month evidence request</li><li>Title, registration, and road-use treatment as separate fields</li><li>Road-class limits, local variability, insurance notes, warnings, and escalation trigger</li><li>Official-source links or source class, review date, confidence, owner, history, and correction route</li></ul></div>
      </section>
      <section className="page-section split-callout">
        <div><p className="section-eyebrow">Source governance</p><h2>Freshness is part of the product.</h2></div>
        <div><p>Public confidence depends on knowing what is verified, review-due, stale, or merely illustrative. The operations preview shows the governance model and its current limits.</p><Link className="text-link" href="/ops">View research operations <span aria-hidden="true">→</span></Link></div>
      </section>
      <section className="page-section" aria-labelledby="glossary-title">
        <div className="section-heading"><div><p className="section-eyebrow">Glossary</p><h2 id="glossary-title">Words that should not blur together.</h2></div></div>
        <dl className="glossary-grid">{glossary.map(([term, definition]) => <div className="glossary-item" key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
      </section>
      <section className="page-section faq-section" aria-labelledby="faq-title">
        <p className="section-eyebrow">Frequently asked questions</p><h2 id="faq-title">A few boundaries worth repeating.</h2>
        <details className="faq-item"><summary>Does a title guarantee I can use a kei truck on every road?</summary><p>No. Title, registration, road use, road class, insurance, and municipal restrictions can be distinct. Check each relevant layer.</p></details>
        <details className="faq-item"><summary>Does the calculator provide a quote?</summary><p>No. It produces a documented planning range. Freight, condition, location, exchange, taxes, fees, and provider pricing can change.</p></details>
        <details className="faq-item"><summary>Can I use KeiWay to buy a vehicle?</summary><p>No. KeiWay does not present live inventory, process payment, take deposits, arrange a purchase, or submit filings.</p></details>
      </section>
    </main>
  );
}
