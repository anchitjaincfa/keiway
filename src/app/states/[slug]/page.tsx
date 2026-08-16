import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStateBySlug, stateRegistry } from "@/data/states";
import { PageShell } from "@/components/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stateRegistry.map((state) => ({ slug: state.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const state = getStateBySlug(slug);
  return state ? { title: state.stateName + " kei truck research", description: state.summary } : {};
}

function Claim({ title, text }: { title: string; text: string }) {
  return <div className="claim-row"><dt>{title}</dt><dd>{text}</dd></div>;
}

export default async function StateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const state = getStateBySlug(slug);
  if (!state) notFound();

  return (
    <PageShell>
      <section className="page-intro state-detail-intro">
        <div className="card-label-row"><span className="state-code state-code-large">{state.stateCode}</span><span className="status-badge status-warning">Illustrative alpha / verification needed</span></div>
        <h1>{state.stateName} research card</h1>
        <p className="lede">{state.summary}</p>
        <p className="notice-strip"><strong>This is not a legal or administrative outcome.</strong> Every claim is illustrative, and every consequential decision needs current confirmation from the relevant authority and qualified professional.</p>
      </section>

      <section className="detail-layout">
        <article className="detail-main">
          <div className="detail-section">
            <p className="small-label">The outcome matrix</p>
            <h2>Separate the questions before you spend money.</h2>
            <dl className="claim-matrix">
              <Claim title="Federal timing screen" text={state.federalEligibility.text} />
              <Claim title={state.titlePath.label} text={state.titlePath.posture.text} />
              <Claim title={state.registrationPath.label} text={state.registrationPath.posture.text} />
              <Claim title={state.roadUse.label} text={state.roadUse.posture.text} />
              <Claim title="Insurance notes" text={state.insuranceNotes.text} />
            </dl>
          </div>
          <div className="detail-section">
            <p className="small-label">Questions for the right authority</p>
            <h2>Bring the exact vehicle, production date, address, and intended use.</h2>
            <div className="question-columns">
              <div><h3>Title and registration</h3><ul className="check-list">{state.titlePath.likelySteps.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>Road use and local variability</h3><ul className="check-list">{state.roadUse.questionsForLocalAuthority.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
          </div>
          <div className="detail-section">
            <p className="small-label">Evidence to confirm</p>
            <h2>Documents are inputs to the question, not a filing checklist.</h2>
            <div className="document-grid">{state.titlePath.documentsToConfirm.map((item) => <div className="document-item" key={item}>{item}</div>)}</div>
          </div>
          <div className="detail-section">
            <p className="small-label">Warnings and escalation</p>
            <div className="detail-warning"><h3>Escalate when the answer affects purchase, import, title, registration, or road use.</h3><p>{state.escalationTrigger}</p></div>
            <ul className="warning-list">{state.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
          </div>
        </article>
        <aside className="detail-aside">
          <div className="source-panel"><span className="small-label">Freshness</span><h2>Verification needed</h2><p>Confidence: <strong>{state.freshness.confidence}</strong></p><p>Research owner: {state.freshness.ownerRole}</p><p>Target review: {state.freshness.nextReviewAt}</p></div>
          <div className="source-panel"><span className="small-label">Sources</span><h2>Start here, then re-check.</h2><ul className="source-list">{state.sources.map((source) => <li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.authority}: {source.title}</a><span>{source.sourceType} / accessed {source.accessedAt}</span></li>)}</ul></div>
          <div className="source-panel"><span className="small-label">Next action</span><h2>Build the rest of the plan.</h2><div className="stack"><Link className="button button-dark" href="/check">Check production month</Link><Link className="button button-light" href="/calculator">Model cost range</Link><Link className="text-link" href="/concierge">Request qualified next step &rarr;</Link></div></div>
        </aside>
      </section>
    </PageShell>
  );
}
