import Link from "next/link";
import { SavedPlanWorkspace } from "@/components/plan/SavedPlanWorkspace";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";

export default function PlanPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="hero-copy"><p className="eyebrow">No account. No hidden handoff.</p><h1>Your private planning scratchpad.</h1><p className="hero-intro">Save only lightweight choices in your current browser: an intended state, use case, illustrative vehicle criteria, and evidence checklist.</p></div>
        <div className="hero-aside"><p className="small-label">Local by design</p><p>Nothing in this workspace is sent to KeiWay. For a separate inquiry, you must deliberately use the concierge page.</p></div>
      </section>
      <section className="page-section"><DisclosureNotice title="Not a legal, title, brokerage, or purchase record" variant="info">A browser-local plan helps organize questions. It does not establish eligibility, reserve a vehicle, file paperwork, or replace a qualified professional.</DisclosureNotice></section>
      <section className="page-section"><SavedPlanWorkspace /></section>
      <section className="page-section split-callout"><div><p className="section-eyebrow">When your plan gets specific</p><h2>Bring evidence, not assumptions.</h2></div><div><p>Use the same documented production month, intended state, and use case when you speak with a qualified source. The more specific the decision, the more important it is to verify it directly.</p><Link className="text-link" href="/resources">Read our methodology <span aria-hidden="true">→</span></Link></div></section>
    </main>
  );
}
