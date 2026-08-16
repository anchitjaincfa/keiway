import Link from "next/link";
import { DisclosureNotice } from "@/components/trust/DisclosureNotice";

export default function PrivacyPage() {
  return (
    <main className="page-shell policy-page">
      <section className="page-hero page-hero-compact"><div className="hero-copy"><p className="eyebrow">Privacy boundary</p><h1>Keep the planning tool small and private.</h1><p className="hero-intro">This alpha is designed to work without accounts, hosted plan storage, document uploads, or a web-form intake.</p></div><div className="hero-aside"><p className="small-label">Effective for the alpha</p><p>This page describes the current static alpha experience and may change if the product's data practices change.</p></div></section>
      <section className="page-section"><DisclosureNotice title="Do not submit sensitive information" variant="caution">Do not send driver-license numbers, Social Security numbers, payment information, signatures, title papers, customs documents, VINs, addresses, or photographs of documents through KeiWay.</DisclosureNotice></section>
      <section className="page-section policy-prose">
        <h2>What stays in your browser</h2><p>The Saved plan and illustrative vehicle selections use browser-local storage only when your browser allows it. KeiWay does not receive that local plan. It can be removed by clearing the plan, clearing browser data, using another device, or using private browsing.</p>
        <h2>What happens if you choose email</h2><p>The concierge and source-correction actions create a draft in your email client. KeiWay does not host that form submission. If you send the email, its contents are handled through the email systems involved and should be limited to the minimum context needed for a reply.</p>
        <h2>What this alpha does not offer</h2><p>No accounts, password profiles, payment collection, document uploads, vehicle purchase flow, CRM promise, or claimed persistent inquiry database are part of this alpha. Analytics are not a prerequisite for using the browser-local tools.</p>
        <h2>Hosting and technical information</h2><p>Like most websites, the hosting provider or your network may process technical request information necessary to deliver a page. KeiWay does not represent that it can control all such infrastructure processing. Review the applicable provider and network policies for their practices.</p>
        <h2>Your choices</h2><p>Use the planning tools without email, clear local storage at any time, and avoid sending any information you do not want handled through email. If you have a privacy question about this alpha, use the general contact route below without including sensitive details.</p>
      </section>
      <section className="page-section split-callout"><div><p className="section-eyebrow">Questions or requests</p><h2>Use a minimal message.</h2></div><div><p>State the page and your request. Please do not attach documents or include identity, account, or payment information.</p><a className="text-link" href="mailto:hello@keiway.co?subject=KeiWay%20privacy%20question">Email privacy question <span aria-hidden="true">→</span></a><p className="microcopy"><Link href="/terms">Terms</Link> and <Link href="/accessibility">accessibility information</Link> are published separately.</p></div></section>
    </main>
  );
}
