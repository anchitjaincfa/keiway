"use client";

import { useMemo, useState } from "react";
import { calculateLandedCost } from "@/lib/costs";

const alphaReference = new Date("2026-08-15T00:00:00.000Z");

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function parseNumber(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function isNonnegative(value: number | null) {
  return value !== null && value >= 0;
}

export function LandedCostCalculator() {
  const [purchasePrice, setPurchasePrice] = useState("8500");
  const [taxRate, setTaxRate] = useState("0");
  const [dutyRate, setDutyRate] = useState("");
  const [titleAllowance, setTitleAllowance] = useState("");
  const purchase = parseNumber(purchasePrice);
  const tax = parseNumber(taxRate);
  const duty = dutyRate.trim() ? parseNumber(dutyRate) : null;
  const title = titleAllowance.trim() ? parseNumber(titleAllowance) : null;
  const errors = [
    purchase === null || purchase <= 0 || purchase > 500000 ? "Enter a vehicle price greater than $0 and no more than $500,000." : "",
    !isNonnegative(tax) || (tax ?? 0) > 25 ? "Enter a tax allowance from 0% through 25%." : "",
    duty !== null && (!isNonnegative(duty) || duty > 100) ? "Enter a duty override from 0% through 100%, or leave it blank." : "",
    title !== null && (!isNonnegative(title) || title > 50000) ? "Enter a title/registration allowance from $0 through $50,000, or leave it blank." : "",
  ].filter(Boolean);
  const estimate = useMemo(() => {
    if (errors.length || purchase === null || tax === null) return null;
    return calculateLandedCost({
      purchasePriceUsd: purchase,
      stateTaxRate: tax / 100,
      dutyRateOverride: duty === null ? undefined : duty / 100,
      titleRegistrationAllowanceUsd: title === null ? undefined : title,
    }, alphaReference);
  }, [purchase, tax, duty, title, errors.length]);

  return (
    <div className="calculator-layout">
      <section className="workflow-card calculator-inputs" aria-labelledby="cost-inputs-heading">
        <div className="eyebrow-row"><span className="eyebrow">Versioned model · alpha-2026.08.0</span><span className="status-badge status-example">No live rates</span></div>
        <h2 id="cost-inputs-heading">Build a transparent planning range.</h2>
        <p>The underlying model includes origin preparation, export logistics, ocean freight, insurance, duty allowance, customs/port, domestic delivery, state allowance, title allowance, and contingency. All rate assumptions are illustrative and versioned.</p>
        <div className="calculator-fields">
          <fieldset className="cost-fieldset">
            <legend>Inputs you control</legend>
            <label className="cost-field" htmlFor="purchase-price"><span>Vehicle purchase price</span><input id="purchase-price" type="number" min="1" max="500000" step="100" value={purchasePrice} onChange={(event) => setPurchasePrice(event.target.value)} /><small>Required. A planning proxy, not a customs value determination.</small></label>
            <label className="cost-field" htmlFor="tax-rate"><span>State tax allowance percentage</span><input id="tax-rate" type="number" min="0" max="25" step="0.1" value={taxRate} onChange={(event) => setTaxRate(event.target.value)} /><small>Optional planning input. This is not a state tax calculation.</small></label>
            <label className="cost-field" htmlFor="duty-rate"><span>Duty override percentage</span><input id="duty-rate" type="number" min="0" max="100" step="0.1" value={dutyRate} onChange={(event) => setDutyRate(event.target.value)} placeholder="Use model range" /><small>Optional. A broker determines classification and applicable duty.</small></label>
            <label className="cost-field" htmlFor="title-allowance"><span>Title and registration allowance</span><input id="title-allowance" type="number" min="0" max="50000" step="50" value={titleAllowance} onChange={(event) => setTitleAllowance(event.target.value)} placeholder="Use model range" /><small>Optional. Only use a current, verified local figure.</small></label>
          </fieldset>
        </div>
        {errors.length > 0 && <p className="field-error" role="alert">{errors[0]}</p>}
      </section>

      <aside className="workflow-card calculator-results" aria-labelledby="scenario-results-heading">
        <span className="eyebrow">Your planning range</span>
        <h2 id="scenario-results-heading">Three scenarios, not a quote.</h2><p className="microcopy">Illustrative model only: the number below is not a customs value, broker quote, tax calculation, or registration estimate. Confirm every quote-required line item and local rate before purchase.</p>
        {!estimate && <p className="notice-strip">Correct the input above to see a scenario range.</p>}
        {estimate && <>
          <div className="scenario-stack" aria-live="polite" aria-atomic="true">
            {(["low", "expected", "high"] as const).map((scenario) => {
              const result = estimate.ranges[scenario];
              return <div className={"scenario-band scenario-" + scenario} key={scenario}><span>{scenario === "expected" ? "Expected planning case" : scenario === "low" ? "Lower planning case" : "Higher planning case"}</span><strong>{formatCurrency(result.totalUsd)}</strong><small>{result.lineItems.filter((item) => item.quoteRequired).length} quote-required assumptions included</small></div>;
            })}
          </div>
          <dl className="estimate-breakdown">
            {estimate.ranges.expected.lineItems.map((item) => <div key={item.key}><dt>{item.label}{item.quoteRequired ? " *" : ""}</dt><dd>{formatCurrency(item.amountUsd)}</dd></div>)}
          </dl>
          <details className="disclosure-panel">
            <summary>Model assumptions, exclusions, and expiry</summary>
            <div><p><strong>Calculated:</strong> {estimate.calculatedAt.slice(0, 10)}. <strong>Refresh by:</strong> {estimate.expiresAt.slice(0, 10)}.</p><p>{estimate.variableRateWarning}</p><p><strong>Exclusions:</strong> {estimate.exclusions.join(" ")}</p><p><strong>No reliance:</strong> {estimate.noRelianceNotice}</p></div>
          </details>
        </>}
      </aside>
    </div>
  );
}
