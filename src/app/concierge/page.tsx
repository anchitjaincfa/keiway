import { ConciergeInquiry } from "@/components/concierge/ConciergeInquiry";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";

export default function ConciergePage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="hero-copy"><p className="eyebrow">Scoped support, clear boundary</p><h1>Ask the next useful question.</h1><p className="hero-intro">When a planning tool cannot reduce uncertainty, send a concise inquiry with only the context needed to frame a careful reply.</p></div>
        <div className="hero-aside"><p className="small-label">What this is not</p><p>KeiWay is not a government office, dealer, customs broker, title agency, insurer, lender, or law firm.</p></div>
      </section>
      <section className="page-section"><DisclosureNotice title="A privacy-minimized alpha" variant="caution">There is no hosted inquiry intake in this alpha. The form creates an email draft in your own email client. Do not send documents, payment information, or identification.</DisclosureNotice></section>
      <section className="page-section concierge-layout">
        <ConciergeInquiry />
        <aside className="concierge-boundaries" aria-labelledby="concierge-boundaries-title"><p className="section-eyebrow">Before you write</p><h2 id="concierge-boundaries-title">Useful context is small.</h2><ul><li>State your intended state and use case.</li><li>Say what evidence you already have, without attaching it.</li><li>Ask one bounded question.</li><li>Keep time-sensitive legal, title, customs, and insurance decisions with qualified professionals and authorities.</li></ul><p className="microcopy">Any reply is informational and may point you to a qualified third party; it is not a representation or guaranteed result.</p></aside>
      </section>
    </main>
  );
}
