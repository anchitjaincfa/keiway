"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type RoadmapStep = {
  id: string;
  phase: string;
  title: string;
  detail: string;
  caution?: string;
  href?: string;
  linkLabel?: string;
};

const storageKey = "keiway-import-roadmap-v1";

const steps: RoadmapStep[] = [
  {
    id: "production-month",
    phase: "Validate",
    title: "Confirm the exact production month",
    detail: "Record the manufacturing month from reliable vehicle records. Do not substitute model year for production month.",
    caution: "If the month does not clear the applicable 25-year screen, pause the plan and get qualified advice before spending money.",
    href: "/check",
    linkLabel: "Open the production-month checker",
  },
  {
    id: "state-research",
    phase: "Validate",
    title: "Research the intended state and local use",
    detail: "Separate title, registration, road-use, road-class, insurance, and local-authority questions. Save current official sources with your notes.",
    caution: "A federal planning screen is not a state title or on-road determination.",
    href: "/check",
    linkLabel: "Review illustrative state questions",
  },
  {
    id: "use-case",
    phase: "Define",
    title: "Write down the intended use case",
    detail: "Describe where the vehicle will live, which roads or property it may use, who will operate it, and what outcome would make the purchase worthwhile.",
  },
  {
    id: "budget",
    phase: "Plan",
    title: "Model a conservative budget",
    detail: "Capture a lower, expected, and higher planning range. Keep live written quotes separate from this illustration.",
    href: "/calculator",
    linkLabel: "Open the cost planner",
  },
  {
    id: "records",
    phase: "Prepare",
    title: "Create a document checklist",
    detail: "List the exact records you expect to need and identify who is responsible for each. Ask a qualified professional which documents matter for your route.",
  },
  {
    id: "vehicle-verification",
    phase: "Prepare",
    title: "Verify the specific vehicle before commitment",
    detail: "Confirm identifiers, condition, production details, seller representations, and any deal-specific assumptions before making a non-refundable commitment.",
  },
  {
    id: "providers",
    phase: "Coordinate",
    title: "Get current quotes and professional guidance",
    detail: "Obtain written terms from the providers you choose. Escalate customs, title, tax, insurance, or regulated questions to qualified professionals.",
  },
  {
    id: "arrival-plan",
    phase: "Coordinate",
    title: "Plan arrival, handoff, and contingencies",
    detail: "Decide where the vehicle will go after arrival and how delays, storage, condition issues, or a changed state answer would alter the plan.",
  },
  {
    id: "final-review",
    phase: "Decide",
    title: "Run a final go / pause review",
    detail: "Compare verified facts, quotes, documents, and risk tolerance against the original use case. A pause is a valid planning outcome.",
  },
];

function parseSavedChecklist(value: string | null): Record<string, boolean> {
  if (!value) return {};
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const saved: Record<string, boolean> = {};
    for (const [key, checked] of Object.entries(parsed)) {
      if (steps.some((step) => step.id === key) && typeof checked === "boolean") saved[key] = checked;
    }
    return saved;
  } catch {
    return {};
  }
}

export function ImportRoadmap() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCompleted(parseSavedChecklist(window.localStorage.getItem(storageKey)));
    } catch {
      setCompleted({});
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(completed));
    } catch {
      // The checklist remains usable when browser storage is unavailable.
    }
  }, [completed, ready]);

  const completedCount = useMemo(() => steps.filter((step) => completed[step.id]).length, [completed]);

  function toggleStep(id: string) {
    setCompleted((current) => ({ ...current, [id]: !current[id] }));
  }

  function resetChecklist() {
    setCompleted({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Nothing to clear when browser storage is unavailable.
    }
  }

  return (
    <section className="roadmap-workspace" aria-labelledby="roadmap-heading">
      <div className="roadmap-status workflow-card">
        <div>
          <span className="eyebrow">Browser-local checklist</span>
          <h2 id="roadmap-heading">Build a path you can explain.</h2>
          <p>Your checklist stays in this browser on this device. It is not sent to KeiWay and does not create an account or a filing.</p>
        </div>
        <div className="progress-summary">
          <strong aria-live="polite">{completedCount} of {steps.length} steps marked</strong>
          <progress className="progress-meter" aria-label="Roadmap completion" value={completedCount} max={steps.length}>{completedCount} of {steps.length}</progress>
          <span className="microcopy">{ready ? "Saved locally in this browser." : "Loading your local checklist…"}</span>
          <button className="button button-quiet" type="button" onClick={resetChecklist}>Reset local checklist</button>
        </div>
      </div>

      <ol className="roadmap-list">
        {steps.map((step, index) => {
          const checkboxId = `roadmap-${step.id}`;
          return (
            <li className={`roadmap-step ${completed[step.id] ? "is-complete" : ""}`} key={step.id}>
              <div className="roadmap-rail" aria-hidden="true"><span>{index + 1}</span></div>
              <div className="roadmap-content">
                <div className="eyebrow-row"><span className="eyebrow">{step.phase}</span>{step.caution && <span className="status-badge status-warning">Decision gate</span>}</div>
                <label className="check-label" htmlFor={checkboxId}>
                  <input id={checkboxId} type="checkbox" checked={Boolean(completed[step.id])} onChange={() => toggleStep(step.id)} />
                  <span>{step.title}</span>
                </label>
                <p>{step.detail}</p>
                {step.caution && <p className="step-caution"><strong>Pause point:</strong> {step.caution}</p>}
                {step.href && step.linkLabel && <Link className="text-link" href={step.href}>{step.linkLabel}</Link>}
              </div>
            </li>
          );
        })}
      </ol>
      <aside className="notice-strip roadmap-disclosure"><strong>Important:</strong> Marking a step complete is only a personal planning note. It does not verify a vehicle, submit paperwork, establish eligibility, or replace current official sources and qualified advice.</aside>
    </section>
  );
}
