"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type StateOutcome = {
  name: string;
  code: string;
  treatment: "Research needed" | "Conditional path" | "High restriction";
  import: string;
  title: string;
  registration: string;
  roadUse: string;
  local: string;
  reviewed: string;
};

const seededStates: StateOutcome[] = [
  {
    name: "California",
    code: "CA",
    treatment: "High restriction",
    import: "Federal production-month gate still applies.",
    title: "Confirm the current title classification with the state authority.",
    registration: "Do not assume a registration path from this example.",
    roadUse: "Road-use treatment may be restricted or locally specific.",
    local: "Ask the relevant DMV and local authority about the intended use.",
    reviewed: "Illustrative seed · research refresh required",
  },
  {
    name: "Pennsylvania",
    code: "PA",
    treatment: "Research needed",
    import: "Federal production-month gate still applies.",
    title: "Verify the title route for the exact vehicle and paperwork.",
    registration: "Confirm current registration treatment before buying.",
    roadUse: "Road class and municipal rules need separate verification.",
    local: "County and municipality details can change the practical answer.",
    reviewed: "Illustrative seed · research refresh required",
  },
  {
    name: "Texas",
    code: "TX",
    treatment: "Conditional path",
    import: "Federal production-month gate still applies.",
    title: "Determine the applicable title category with an official source.",
    registration: "Confirm the current route and any proof requirements.",
    roadUse: "On-road use can depend on classification and road type.",
    local: "Check county, city, and road-owner constraints for intended travel.",
    reviewed: "Illustrative seed · research refresh required",
  },
];

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// A fixed reference prevents an SSR/client clock disagreement. A researched data
// release should update this alongside its documented review date.
const referenceDate = { year: 2026, month: 8 };
const federalThreshold = { year: referenceDate.year - 25, month: referenceDate.month };

function isOldEnough(year: number, month: number) {
  return year < federalThreshold.year || (year === federalThreshold.year && month <= federalThreshold.month);
}

export function EligibilityChecker() {
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [stateCode, setStateCode] = useState(seededStates[0].code);
  const selectedState = seededStates.find((item) => item.code === stateCode) ?? seededStates[0];
  const threshold = useMemo(() => federalThreshold, []);
  const productionMonthIsComplete = Boolean(year && month);
  const oldEnough = productionMonthIsComplete && isOldEnough(Number(year), Number(month));
  const years = Array.from({ length: referenceDate.year - 1988 + 1 }, (_, index) => referenceDate.year - index);

  return (
    <div className="workflow-stack">
      <section className="workflow-card checker-card" aria-labelledby="production-month-heading">
        <div className="eyebrow-row"><span className="eyebrow">Step 1 of 2</span><span className="status-badge status-warning">Required gate</span></div>
        <h2 id="production-month-heading">Confirm the production month first.</h2>
        <p>The federal age question is evaluated by production month, not just model year. For this alpha&apos;s fixed <strong>{monthNames[referenceDate.month - 1]} {referenceDate.year}</strong> reference date, the planning threshold is <strong>{monthNames[threshold.month - 1]} {threshold.year}</strong> or earlier. Verify the current threshold before acting.</p>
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
        <div className={`eligibility-result ${productionMonthIsComplete ? (oldEnough ? "result-positive" : "result-caution") : "result-neutral"}`} aria-live="polite">
          {!productionMonthIsComplete && <p><strong>Select a production month</strong> to see the first planning gate.</p>}
          {productionMonthIsComplete && oldEnough && <p><strong>Planning signal: the selected month clears this 25-year age screen.</strong> Continue to state-specific research; this does not decide title, registration, road use, or admissibility.</p>}
          {productionMonthIsComplete && !oldEnough && <p><strong>Planning signal: the selected month has not reached the 25-year threshold yet.</strong> Do not treat this as a purchase go-ahead; confirm the exact production date and seek qualified advice before proceeding.</p>}
        </div>
      </section>

      <section className="workflow-card checker-card" aria-labelledby="state-treatment-heading">
        <div className="eyebrow-row"><span className="eyebrow">Step 2 of 2</span><span className="status-badge status-example">Seeded examples only</span></div>
        <h2 id="state-treatment-heading">Map the state treatment into separate questions.</h2>
        <p className="callout-copy">These are deliberately incomplete, illustrative research records—not a nationwide registry or current legal guidance. Verify every consequential answer with current official sources and qualified professionals.</p>
        <label className="field-label field-wide" htmlFor="state-treatment">Intended state
          <select id="state-treatment" value={stateCode} onChange={(event) => setStateCode(event.target.value)}>
            {seededStates.map((item) => <option value={item.code} key={item.code}>{item.name} ({item.code})</option>)}
          </select>
        </label>
        <div className="outcome-heading">
          <div><span className="outcome-state">{selectedState.name}</span><span className="microcopy">{selectedState.reviewed}</span></div>
          <span className={`status-badge ${selectedState.treatment === "High restriction" ? "status-danger" : selectedState.treatment === "Conditional path" ? "status-caution" : "status-warning"}`}>{selectedState.treatment}</span>
        </div>
        <dl className="outcome-matrix">
          <div><dt>Import gate</dt><dd>{selectedState.import}</dd></div>
          <div><dt>Title path</dt><dd>{selectedState.title}</dd></div>
          <div><dt>Registration path</dt><dd>{selectedState.registration}</dd></div>
          <div><dt>Road use</dt><dd>{selectedState.roadUse}</dd></div>
          <div><dt>Local variability</dt><dd>{selectedState.local}</dd></div>
        </dl>
        <div className="action-row">
          <Link className="button button-dark" href="/roadmap">Start a local checklist</Link>
          <Link className="text-link" href="/calculator">Model an illustrative budget</Link>
        </div>
      </section>
    </div>
  );
}
