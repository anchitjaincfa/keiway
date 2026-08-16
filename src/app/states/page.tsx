import type { Metadata } from "next";
import Link from "next/link";
import { STATE_DATA_DISCLAIMER, stateRegistry } from "@/data/states";
import { PageShell } from "@/components/site";

export const metadata: Metadata = {
  title: "State registry",
  description: "A source-linked, verification-first illustrative state research directory for kei truck planning.",
};

function riskLabel(risk: string) {
  return risk.replaceAll("-", " ");
}

export default function StatesPage() {
  return (
    <PageShell>
      <section className="page-intro registry-intro">
        <span className="eyebrow">State research directory  -  Alpha</span>
        <h1>Start with the source trail, not a yes or no.</h1>
        <p className="lede">A usable state answer separates title, registration, road use, local variability, and the questions still open. This alpha contains an intentionally limited illustrative subset.</p>
        <p className="notice-strip"><strong>Verification required.</strong> {STATE_DATA_DISCLAIMER}</p>
      </section>

      <section className="registry-summary" aria-label="Registry coverage">
        <div><span className="small-label">Alpha coverage</span><strong>{stateRegistry.length} illustrative state cards</strong></div>
        <div><span className="small-label">Research status</span><strong>All records need primary-source verification</strong></div>
        <div><span className="small-label">Data discipline</span><strong>Source, freshness, owner, and correction route visible</strong></div>
      </section>

      <section className="state-directory" aria-labelledby="state-directory-heading">
        <div className="section-header">
          <div><p className="eyebrow">Explore by state</p><h2 className="section-title" id="state-directory-heading">A research workspace, not a registration promise.</h2></div>
          <p className="section-description">Open a card to review the planning posture, authority links, document questions, and escalation trigger.</p>
        </div>
        <div className="registry-grid">
          {stateRegistry.map((state) => (
            <Link className={"state-card risk-" + state.riskLabel} href={"/states/" + state.slug} key={state.id}>
              <div className="card-label-row"><span className="state-code">{state.stateCode}</span><span className="status-badge status-warning">{riskLabel(state.riskLabel)}</span></div>
              <h3>{state.stateName}</h3>
              <p>{state.summary}</p>
              <div className="state-card-meta"><span>Confidence: {state.freshness.confidence}</span><span>Next review: {state.freshness.nextReviewAt}</span></div>
              <span className="text-link">Open research card &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="registry-callout">
        <div><p className="eyebrow">Do not see your state?</p><h2>The honest answer is: it has not been researched in this alpha.</h2><p>Use the import roadmap to organize the questions you need to ask, then request a qualified next step with the exact vehicle and intended use.</p></div>
        <div className="hero-actions"><Link className="button button-dark" href="/roadmap">Open import roadmap</Link><Link className="button button-light" href="/concierge">Request a next step</Link></div>
      </section>
    </PageShell>
  );
}
