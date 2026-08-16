"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { stateRegistry } from "@/data/states";
import { evaluateProductionMonthEligibility } from "@/lib/eligibility";
import type { StateCode } from "@/lib/types";

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const alphaReference = new Date("2026-08-15T00:00:00.000Z");

function resultClass(status: string) {
  if (status === "eligible") return "result-positive";
  if (status === "needs-production-day") return "result-caution";
  return "result-neutral";
}

export function EligibilityChecker() {
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [stateCode, setStateCode] = useState(stateRegistry[0]?.stateCode ?? "");
  const selectedState = stateRegistry.find((state) => state.stateCode === stateCode) ?? stateRegistry[0];
  const productionMonth = year && month ? year + "-" + month.padStart(2, "0") : "";
  const result = useMemo(
    () => productionMonth ? evaluateProductionMonthEligibility(productionMonth, alphaReference) : null,
    [productionMonth],
  );
  const years = Array.from({ length: 39 }, (_, index) => 2026 - index);

  return (
    <div className="workflow-stack">
      <section className="workflow-card checker-card" aria-labelledby="production-month-heading">
        <div className="eyebrow-row"><span className="eyebrow">Step 1 of 2</span><span className="status-badge status-warning">Required gate</span></div>
        <h2 id="production-month-heading">Confirm the production month first.</h2>
        <p>The 25-year timing screen is modeled by production month, not model year. This alpha uses a fixed reference date of August 15, 2026 so the result is deterministic and reviewable. It is not a legal, customs, title, or registration outcome.</p>
        <div className="form-grid" role="group" aria-label="Production month">
          <label className="field-label" htmlFor="production-year">Production year
            <select id="production-year" value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="">Select year</option>
              {years.map((value) => <option value={value} key={value}>{value}</option>)}
            </select>
          </label>
          <label className="field-label" htmlFor="production-month">Production month
            <select id="production-month" value={month} onChange={(event) => setMonth(event.target.value)}>
              <option value="">Select month</option>
              {monthNames.map((label, index) => <option value={index + 1} key={label}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className={"eligibility-result " + (result ? resultClass(result.status) : "result-neutral")} aria-live="polite">
          {!result && <p><strong>Select a production month</strong> to assess the first planning gate.</p>}
          {result && <p><strong>{result.explanation}</strong> {result.nextAction}</p>}
          {result?.status === "needs-production-day" && <p className="microcopy">Because this is the anniversary month, the precise build day needs confirmation before relying on the timing screen.</p>}
        </div>
      </section>

      {selectedState && <section className="workflow-card checker-card" aria-labelledby="state-treatment-heading">
        <div className="eyebrow-row"><span className="eyebrow">Step 2 of 2</span><span className="status-badge status-example">Illustrative records only</span></div>
        <h2 id="state-treatment-heading">Map the state into separate questions.</h2>
        <p className="callout-copy">This selector contains exactly five illustrative alpha records: CA, FL, ME, TX, and WA. Each card is a source-linked research starting point; no selection, or silence for another state, is an outcome or a nationwide answer.</p>
        <label className="field-label field-wide" htmlFor="state-treatment">Intended state
          <select id="state-treatment" value={stateCode} onChange={(event) => setStateCode(event.target.value as StateCode)}>
            {stateRegistry.map((state) => <option value={state.stateCode} key={state.id}>{state.stateName} ({state.stateCode})</option>)}
          </select>
        </label>
        <div className="outcome-heading">
          <div><span className="outcome-state">{selectedState.stateName}</span><span className="microcopy">Freshness: {selectedState.freshness.status} / confidence: {selectedState.freshness.confidence}</span></div>
          <span className="status-badge status-warning">{selectedState.riskLabel.replaceAll("-", " ")}</span>
        </div>
        <dl className="outcome-matrix">
          <div><dt>Federal timing</dt><dd>{selectedState.federalEligibility.text}</dd></div>
          <div><dt>Title path</dt><dd>{selectedState.titlePath.posture.text}</dd></div>
          <div><dt>Registration path</dt><dd>{selectedState.registrationPath.posture.text}</dd></div>
          <div><dt>Road use</dt><dd>{selectedState.roadUse.posture.text}</dd></div>
          <div><dt>Local variability</dt><dd>{selectedState.localVariability.text}</dd></div>
        </dl>
        <div className="action-row">
          <Link className="button button-dark" href={"/states/" + selectedState.slug}>Open source trail</Link>
          <Link className="text-link" href="/roadmap">Start a local checklist</Link>
        </div>
      </section>}
    </div>
  );
}
