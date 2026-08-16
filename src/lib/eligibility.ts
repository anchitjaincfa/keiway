import type { ProductionMonthEligibility } from "./types";

const PRODUCTION_MONTH_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;
const STATUTORY_AGE_YEARS = 25 as const;

function dateOnlyUtc(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatMonth(year: number, monthIndex: number): string {
  return String(year) + "-" + String(monthIndex + 1).padStart(2, "0");
}

function invalidResult(productionMonth: string, asOf: Date): ProductionMonthEligibility {
  return {
    status: "invalid-production-month",
    productionMonth,
    asOf: formatDate(asOf),
    statutoryAgeYears: STATUTORY_AGE_YEARS,
    cutoffMonth: formatMonth(asOf.getUTCFullYear() - STATUTORY_AGE_YEARS, asOf.getUTCMonth()),
    earliestPossibleEligibilityDate: null,
    conservativeEligibilityDate: null,
    explanation: "Enter a production month in YYYY-MM form so the 25-year timing can be assessed.",
    nextAction: "Confirm the vehicle's production month from a manufacturer, exporter, or title document.",
    assumptions: ["This alpha does not infer a production month from a model year or listing title."],
  };
}

/**
 * Screens the federal 25-year timing question using only a production month.
 * The anniversary month is intentionally unresolved because its exact build day
 * can still determine eligibility. This is not legal or customs advice.
 */
export function evaluateProductionMonthEligibility(
  productionMonth: string,
  asOf: Date = new Date(),
): ProductionMonthEligibility {
  const normalizedAsOf = dateOnlyUtc(asOf);
  if (Number.isNaN(normalizedAsOf.getTime())) {
    throw new RangeError("asOf must be a valid Date");
  }

  const match = PRODUCTION_MONTH_PATTERN.exec(productionMonth);
  if (!match) {
    return invalidResult(productionMonth, normalizedAsOf);
  }

  const productionYear = Number(match[1]);
  const productionMonthIndex = Number(match[2]) - 1;
  const anniversaryYear = productionYear + STATUTORY_AGE_YEARS;
  const earliestPossible = new Date(Date.UTC(anniversaryYear, productionMonthIndex, 1));
  const conservative = new Date(Date.UTC(anniversaryYear, productionMonthIndex + 1, 0));
  const cutoffMonth = formatMonth(normalizedAsOf.getUTCFullYear() - STATUTORY_AGE_YEARS, normalizedAsOf.getUTCMonth());
  const productionOrdinal = productionYear * 12 + productionMonthIndex;
  const cutoffOrdinal = (normalizedAsOf.getUTCFullYear() - STATUTORY_AGE_YEARS) * 12 + normalizedAsOf.getUTCMonth();
  const assumptions = [
    "Federal timing is screened against a 25-year age threshold; separate import, customs, emissions, state, and local rules can still apply.",
    "Only a production month was supplied. A same-month result needs the exact production day before relying on it.",
    "Dates are evaluated as UTC calendar dates to keep results deterministic across browser time zones.",
  ];

  if (productionOrdinal < cutoffOrdinal) {
    return {
      status: "eligible",
      productionMonth,
      asOf: formatDate(normalizedAsOf),
      statutoryAgeYears: STATUTORY_AGE_YEARS,
      cutoffMonth,
      earliestPossibleEligibilityDate: formatDate(earliestPossible),
      conservativeEligibilityDate: formatDate(conservative),
      explanation: "The supplied production month is before the current 25-year anniversary month.",
      nextAction: "Obtain documentary proof of the production date and confirm the complete import and state-specific path before purchase or shipment.",
      assumptions,
    };
  }

  if (productionOrdinal === cutoffOrdinal) {
    return {
      status: "needs-production-day",
      productionMonth,
      asOf: formatDate(normalizedAsOf),
      statutoryAgeYears: STATUTORY_AGE_YEARS,
      cutoffMonth,
      earliestPossibleEligibilityDate: formatDate(earliestPossible),
      conservativeEligibilityDate: formatDate(conservative),
      explanation: "The production month matches the current 25-year anniversary month; the exact production day controls the timing screen.",
      nextAction: "Confirm the exact production day. Do not schedule entry until a qualified importer confirms the applicable timing requirement.",
      assumptions,
    };
  }

  return {
    status: "not-yet-eligible",
    productionMonth,
    asOf: formatDate(normalizedAsOf),
    statutoryAgeYears: STATUTORY_AGE_YEARS,
    cutoffMonth,
    earliestPossibleEligibilityDate: formatDate(earliestPossible),
    conservativeEligibilityDate: formatDate(conservative),
    explanation: "The supplied production month is after the current 25-year anniversary month.",
    nextAction: "Recheck near the vehicle's 25-year anniversary and confirm its exact production day before import planning.",
    assumptions,
  };
}
