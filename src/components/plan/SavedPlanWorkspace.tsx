"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

const storageKey = "keiway.local-plan.v1";
type LocalPlan = { state?: string; useCase?: string; examples?: string[]; checklist?: string[]; updatedAt?: string };

const steps = [
  { id: "month", label: "Capture a production-month document", detail: "Do not rely on a listing year alone." },
  { id: "state", label: "Read the intended state's treatment", detail: "Separate title, registration, road use, and local restrictions." },
  { id: "cost", label: "Run a bounded cost scenario", detail: "Keep the assumptions and quote-required items visible." },
  { id: "professional", label: "Identify any qualified escalation", detail: "Use a licensed or qualified professional where the decision requires one." },
];
const savedLabels: Record<string, string> = { "farm-runabout": "Compact farm runabout", "town-errand": "Town errand vehicle", "fleet-utility": "Small-site utility vehicle" };

function readPlan(): LocalPlan {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as LocalPlan) : {};
  } catch { return {}; }
}

export function SavedPlanWorkspace() {
  const [plan, setPlan] = useState<LocalPlan>({});
  const [state, setState] = useState("");
  const [useCase, setUseCase] = useState("");
  const [message, setMessage] = useState("This plan has not been saved in this browser yet.");

  useEffect(() => {
    const current = readPlan();
    setPlan(current); setState(current.state ?? ""); setUseCase(current.useCase ?? "");
    if (current.updatedAt) setMessage("Loaded the last local update from " + new Date(current.updatedAt).toLocaleString() + ".");
  }, []);

  function persist(next: LocalPlan, messageText: string) {
    const withTimestamp = { ...next, updatedAt: new Date().toISOString() };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(withTimestamp));
      setPlan(withTimestamp); setMessage(messageText);
    } catch { setMessage("Your browser did not allow local saving. Nothing was sent to KeiWay."); }
  }

  function saveDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    persist({ ...plan, state: state.trim(), useCase: useCase.trim() }, "Plan details saved to this browser.");
  }
  function toggleStep(stepId: string) {
    const existing = plan.checklist ?? [];
    const checklist = existing.includes(stepId) ? existing.filter((item) => item !== stepId) : [...existing, stepId];
    persist({ ...plan, checklist }, "Checklist updated in this browser.");
  }
  function resetPlan() {
    try {
      window.localStorage.removeItem(storageKey);
      setPlan({}); setState(""); setUseCase(""); setMessage("Local plan cleared from this browser.");
    } catch { setMessage("Your browser did not allow clearing local storage."); }
  }

  const selectedExamples = (plan.examples ?? []).map((id) => savedLabels[id]).filter((label): label is string => Boolean(label));

  return (
    <section className="local-plan-workspace" aria-labelledby="saved-plan-heading">
      <div className="plan-workspace-heading"><div><p className="section-eyebrow">Browser-local workspace</p><h2 id="saved-plan-heading">Make the next decision smaller.</h2></div><button className="button button-text" type="button" onClick={resetPlan}>Clear this browser’s plan</button></div>
      <p className="local-plan-privacy">KeiWay does not create an account or transmit this plan. Clearing browser data or using another device will remove it.</p>
      <p className="sr-only" role="status" aria-live="polite">{message}</p>
      <div className="plan-grid">
        <form className="plan-card form-card" onSubmit={saveDetails}>
          <h3>Working context</h3><div className="form-grid">
            <label className="form-field"><span>Intended state</span><input value={state} onChange={(event) => setState(event.target.value)} name="state" autoComplete="address-level1" placeholder="For example: Oregon" /></label>
            <label className="form-field"><span>Primary use case</span><input value={useCase} onChange={(event) => setUseCase(event.target.value)} name="useCase" placeholder="For example: property chores" /></label>
          </div><button className="button" type="submit">Save local details</button>
        </form>
        <section className="plan-card" aria-labelledby="saved-briefs-title">
          <h3 id="saved-briefs-title">Illustrative briefs</h3>
          {selectedExamples.length ? <ul className="saved-brief-list">{selectedExamples.map((label) => <li key={label}>{label}</li>)}</ul> : <p>No illustrative brief is saved yet. <Link className="text-link" href="/examples">Browse criteria cards</Link>.</p>}
        </section>
      </div>
      <section className="plan-card checklist-card" aria-labelledby="checklist-title">
        <div className="section-heading"><div><p className="section-eyebrow">Decision checklist</p><h3 id="checklist-title">Evidence before confidence</h3></div><Link className="text-link" href="/roadmap">View the full roadmap <span aria-hidden="true">→</span></Link></div>
        <div className="checklist-list">{steps.map((step) => {
          const complete = (plan.checklist ?? []).includes(step.id);
          return <label className={complete ? "checklist-item is-complete" : "checklist-item"} key={step.id}><input type="checkbox" checked={complete} onChange={() => toggleStep(step.id)} /><span><strong>{step.label}</strong><small>{step.detail}</small></span></label>;
        })}</div>
      </section>
      <div className="plan-next-actions"><Link className="button" href="/check">Check eligibility</Link><Link className="button button-secondary" href="/calculator">Model a cost range</Link><Link className="button button-secondary" href="/concierge">Ask a scoped question</Link></div>
    </section>
  );
}
