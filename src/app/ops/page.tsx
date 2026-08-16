import Link from "next/link";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";
import { SourceLedger, type LedgerEntry } from "@/components/trust/SourceLedger";

const ledger: LedgerEntry[] = [
  { topic: "Federal production-month gate", sourceClass: "Methodology sample; no live authority integration", reviewed: "Alpha baseline", nextReview: "Before public reliance", owner: "Research operations", status: "illustrative" },
  { topic: "State treatment matrix", sourceClass: "Illustrative schema only", reviewed: "Alpha baseline", nextReview: "Before each state publication", owner: "Registry researcher", status: "illustrative" },
  { topic: "Cost model assumptions", sourceClass: "Versioned planning model", reviewed: "Alpha baseline", nextReview: "Before public promotion", owner: "Product operations", status: "review-due" },
];

const runbooks = [
  ["Correction requests", "Record the claim, supporting source, scope of impact, reporter contact preference, triage owner, and disposition. Do not ask the reporter for sensitive documents."],
  ["Freshness review", "Recheck primary-source links, effective dates, local caveats, and escalation language before the record's next review date. Downgrade visibility when review is overdue."],
  ["Content incidents", "Temporarily remove or label a materially misleading record, document the decision, notify affected workflow owners, and publish a concise correction note when appropriate."],
];

export default function OperationsPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="hero-copy"><p className="eyebrow">Public research operations</p><h1>Trust needs an operating system.</h1><p className="hero-intro">This is a transparent preview of how a compliance-first registry should expose freshness, ownership, uncertainty, and correction paths.</p></div>
        <div className="hero-aside"><p className="small-label">Current state</p><p>KeiWay alpha does not claim a live, comprehensive, or continuously monitored state-rule registry.</p></div>
      </section>
      <section className="page-section"><DisclosureNotice title="Illustrative operations ledger" variant="caution">The entries below describe the alpha's intended governance model. They are not a live research feed, official source index, or statement that a rule was verified on the dates shown.</DisclosureNotice></section>
      <section className="page-section">
        <div className="section-heading"><div><p className="section-eyebrow">Freshness ledger</p><h2>Every consequential claim needs an owner and a next review.</h2></div><p className="section-intro">Status labels should make it obvious when the product knows less than a user may need for a decision.</p></div>
        <SourceLedger entries={ledger} />
      </section>
      <section className="page-section">
        <div className="section-heading"><div><p className="section-eyebrow">Runbooks</p><h2>What happens when a source changes.</h2></div></div>
        <div className="card-grid">{runbooks.map(([title, copy], index) => <article className="trust-card" key={title}><span className="trust-card-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="page-section split-callout">
        <div><p className="section-eyebrow">Report a concern</p><h2>Point to the claim, not your personal paperwork.</h2></div>
        <div><p>For an alpha correction request, send the page or claim, what appears incorrect, and a public or official source if you have one. Do not include IDs, VINs, payment records, or title documents.</p><a className="text-link" href="mailto:hello@keiway.co?subject=KeiWay%20source%20correction">Open a correction email <span aria-hidden="true">→</span></a><p className="microcopy">Sending an email is optional and does not create a support ticket or guarantee a response.</p></div>
      </section>
      <section className="page-section policy-links"><Link className="text-link" href="/resources">Read methodology</Link><Link className="text-link" href="/privacy">Read privacy boundary</Link><Link className="text-link" href="/terms">Read terms</Link></section>
    </main>
  );
}
