"use client";

import { useMemo, useState } from "react";

type CostKey = "vehicle" | "sellerFees" | "oceanFreight" | "usInland" | "portHandling" | "documents" | "stateCosts" | "contingency";

type CostField = {
  key: CostKey;
  label: string;
  help: string;
  group: "Vehicle" | "Transport" | "Planning reserve";
};

const fields: CostField[] = [
  { key: "vehicle", label: "Vehicle price", help: "Your expected purchase price before any live quote adjustments.", group: "Vehicle" },
  { key: "sellerFees", label: "Seller / auction fees", help: "An illustrative allowance; confirm the exact seller fee schedule.", group: "Vehicle" },
  { key: "oceanFreight", label: "Ocean transport", help: "Use a quote or a conservative planning allowance.", group: "Transport" },
  { key: "usInland", label: "U.S. inland transport", help: "From arrival point to your intended destination.", group: "Transport" },
  { key: "portHandling", label: "Port & handling allowance", help: "Quote-required and highly variable; not an official fee estimate.", group: "Transport" },
  { key: "documents", label: "Documentation & professional reserve", help: "A planning reserve for services you choose to obtain.", group: "Planning reserve" },
  { key: "stateCosts", label: "State / local reserve", help: "Use only after verifying the specific state and local treatment.", group: "Planning reserve" },
  { key: "contingency", label: "Contingency reserve", help: "For timing, condition, storage, repair, or other uncertainty.", group: "Planning reserve" },
];

const initialValues: Record<CostKey, number> = {
  vehicle: 8500,
  sellerFees: 650,
  oceanFreight: 2400,
  usInland: 1200,
  portHandling: 900,
  documents: 750,
  stateCosts: 800,
  contingency: 1500,
};

const initialDrafts: Record<CostKey, string> = {
  vehicle: "8500",
  sellerFees: "650",
  oceanFreight: "2400",
  usInland: "1200",
  portHandling: "900",
  documents: "750",
  stateCosts: "800",
  contingency: "1500",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function clampCost(value: number) {
  return Math.min(Math.max(value, 0), 500000);
}

function parseCost(value: string) {
  const normalized = value.trim();
  if (!normalized) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? clampCost(parsed) : null;
}

export function LandedCostCalculator() {
  const [values, setValues] = useState<Record<CostKey, number>>(initialValues);
  const [drafts, setDrafts] = useState<Record<CostKey, string>>(initialDrafts);
  const [errors, setErrors] = useState<Partial<Record<CostKey, string>>>({});
  const results = useMemo(() => {
    const expected = Object.values(values).reduce((sum, value) => sum + value, 0);
    const nonVehicle = Math.max(0, expected - values.vehicle);
    return {
      low: values.vehicle + nonVehicle * 0.85,
      expected,
      high: values.vehicle + nonVehicle * 1.25,
    };
  }, [values]);

  function updateValue(key: CostKey, value: string) {
    setDrafts((current) => ({ ...current, [key]: value }));
    const parsed = parseCost(value);
    if (parsed !== null) {
      setValues((current) => ({ ...current, [key]: parsed }));
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  function settleValue(key: CostKey) {
    const parsed = parseCost(drafts[key]);
    if (parsed === null) {
      setErrors((current) => ({ ...current, [key]: "Enter a dollar amount of zero or more." }));
      return;
    }
    setValues((current) => ({ ...current, [key]: parsed }));
    setDrafts((current) => ({ ...current, [key]: String(parsed) }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  return (
    <div className="calculator-layout">
      <section className="workflow-card calculator-inputs" aria-labelledby="cost-inputs-heading">
        <div className="eyebrow-row"><span className="eyebrow">Illustrative model · v0.1</span><span className="status-badge status-example">No live rates</span></div>
        <h2 id="cost-inputs-heading">Build a conservative planning range.</h2>
        <p>Enter your working assumptions in U.S. dollars. Values are kept between $0 and $500,000. Each field stays in your browser while this page is open; KeiWay does not fetch quotes, store these values, or provide a purchase price.</p>
        <div className="calculator-fields">
          {(["Vehicle", "Transport", "Planning reserve"] as const).map((group) => (
            <fieldset className="cost-fieldset" key={group}>
              <legend>{group}</legend>
              {fields.filter((field) => field.group === group).map((field) => {
                const inputId = `cost-${field.key}`;
                return (
                  <div className="cost-field" key={field.key}>
                    <label htmlFor={inputId}>{field.label}</label>
                    <span className="input-prefix" aria-hidden="true">$</span>
                    <input
                      id={inputId}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="500000"
                      step="50"
                      value={drafts[field.key]}
                      onChange={(event) => updateValue(field.key, event.target.value)}
                      onBlur={() => settleValue(field.key)}
                      aria-describedby={errors[field.key] ? `${inputId}-help ${inputId}-error` : `${inputId}-help`}
                      aria-invalid={Boolean(errors[field.key])}
                    />
                    <p id={`${inputId}-help`} className="microcopy">{field.help}</p>
                    {errors[field.key] && <p id={`${inputId}-error`} className="field-error" role="alert">{errors[field.key]}</p>}
                  </div>
                );
              })}
            </fieldset>
          ))}
        </div>
      </section>

      <aside className="workflow-card calculator-results" aria-labelledby="scenario-results-heading">
        <span className="eyebrow">Your planning range</span>
        <h2 id="scenario-results-heading">Three scenarios, not a quote.</h2>
        <div className="scenario-stack" aria-live="polite" aria-atomic="true">
          <div className="scenario-band scenario-low"><span>Lower planning case</span><strong>{formatCurrency(results.low)}</strong><small>Assumes non-vehicle costs land 15% below your inputs.</small></div>
          <div className="scenario-band scenario-expected"><span>Your input total</span><strong>{formatCurrency(results.expected)}</strong><small>The unadjusted sum of the assumptions on this page.</small></div>
          <div className="scenario-band scenario-high"><span>Higher planning case</span><strong>{formatCurrency(results.high)}</strong><small>Assumes non-vehicle costs land 25% above your inputs.</small></div>
        </div>
        <dl className="estimate-breakdown">
          <div><dt>Vehicle & seller</dt><dd>{formatCurrency(values.vehicle + values.sellerFees)}</dd></div>
          <div><dt>Transport</dt><dd>{formatCurrency(values.oceanFreight + values.usInland + values.portHandling)}</dd></div>
          <div><dt>Planning reserve</dt><dd>{formatCurrency(values.documents + values.stateCosts + values.contingency)}</dd></div>
        </dl>
        <details className="disclosure-panel">
          <summary>How this estimate works and what it excludes</summary>
          <div>
            <p><strong>Formula:</strong> expected equals the sum of your inputs. The lower and higher cases adjust only the non-vehicle portion by -15% and +25%. Formula version: alpha-model-0.1.</p>
            <p><strong>Not included unless you add them:</strong> condition repairs, financing, insurance, taxes, duties, bonds, inspections, storage, currency changes, or any fee that a provider or authority requires. These categories can be material and may change.</p>
            <p><strong>No reliance:</strong> This is an illustrative budgeting aid, not an appraisal, customs calculation, legal advice, freight quote, title quote, or guarantee of total cost. Request current written quotes and verify requirements before committing funds.</p>
          </div>
        </details>
      </aside>
    </div>
  );
}
