import Link from "next/link";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";

const terms = [
  ["Informational planning only", "KeiWay provides general information, workflows, estimates, and questions. It is not legal, tax, customs, insurance, investment, title, licensing, mechanical, or safety advice."],
  ["No agency or regulated-service role", "KeiWay is not a government site, dealer, auction, customs broker, title agency, insurer, lender, carrier, repair facility, or law firm. It does not submit filings, accept payment, arrange a purchase, or guarantee an outcome."],
  ["No live-inventory representation", "Illustrative vehicle cards are criteria examples only. They are not listings, offers, appraisals, availability statements, endorsements, or purchase recommendations."],
  ["Ranges and source limits", "Calculator and registry material use stated assumptions and may be incomplete, outdated, or inapplicable to a particular vehicle, state, locality, or circumstance. Confirm important facts directly with appropriate authorities and qualified professionals."],
  ["Your use", "Do not use the service to submit sensitive information, impersonate another person, interfere with the site, or treat a planning result as authorization to import, register, insure, operate, buy, or sell a vehicle."],
  ["Changes and availability", "This alpha may change, pause, or be withdrawn without notice. KeiWay may correct, qualify, or remove content when a research or safety concern is identified."],
];

export default function TermsPage() {
  return (
    <main className="page-shell policy-page">
      <section className="page-hero page-hero-compact"><div className="hero-copy"><p className="eyebrow">Terms and limitations</p><h1>Useful planning, without pretending to be a transaction.</h1><p className="hero-intro">These alpha terms describe the boundaries that keep a planning workspace from presenting itself as a regulated service or authoritative decision engine.</p></div></section>
      <section className="page-section"><DisclosureNotice title="Read before relying on a result" variant="caution">Import, title, registration, taxation, insurance, local-road, and safety decisions can be consequential and time-sensitive. The relevant authority or qualified professional is the decision source.</DisclosureNotice></section>
      <section className="page-section policy-prose"><ol className="terms-list">{terms.map(([title, copy]) => <li key={title}><h2>{title}</h2><p>{copy}</p></li>)}</ol></section>
      <section className="page-section split-callout"><div><p className="section-eyebrow">Before a material decision</p><h2>Verify the exact situation.</h2></div><div><p>Use the production-month record, actual vehicle condition, intended jurisdiction, and current authoritative guidance—not generic examples—to evaluate a real plan.</p><Link className="text-link" href="/resources">Read methodology <span aria-hidden="true">→</span></Link></div></section>
    </main>
  );
}
