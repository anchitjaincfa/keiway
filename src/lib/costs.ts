import type {
  CostCalculatorInput,
  CostLineItem,
  CostScenario,
  CostScenarioResult,
  LandedCostEstimate,
  ResolvedCostCalculatorInput,
} from "./types";

export const COST_MODEL_VERSION = "alpha-2026.08.0";

const SCENARIO_CONFIG = {
  low: {
    originPreparationUsd: 600,
    exportInlandLogisticsUsd: 500,
    oceanFreightUsd: 1800,
    marineInsuranceRate: 0.01,
    dutyRate: 0.025,
    customsEntryAndBondUsd: 350,
    portAndReleaseUsd: 500,
    domesticDeliveryUsd: 400,
    titleRegistrationAllowanceUsd: 200,
    contingencyRate: 0.07,
  },
  expected: {
    originPreparationUsd: 900,
    exportInlandLogisticsUsd: 850,
    oceanFreightUsd: 2600,
    marineInsuranceRate: 0.015,
    dutyRate: 0.125,
    customsEntryAndBondUsd: 600,
    portAndReleaseUsd: 900,
    domesticDeliveryUsd: 1100,
    titleRegistrationAllowanceUsd: 350,
    contingencyRate: 0.12,
  },
  high: {
    originPreparationUsd: 1400,
    exportInlandLogisticsUsd: 1300,
    oceanFreightUsd: 3800,
    marineInsuranceRate: 0.02,
    dutyRate: 0.25,
    customsEntryAndBondUsd: 1000,
    portAndReleaseUsd: 1400,
    domesticDeliveryUsd: 2400,
    titleRegistrationAllowanceUsd: 750,
    contingencyRate: 0.2,
  },
} as const;

const SCENARIOS: readonly CostScenario[] = ["low", "expected", "high"];
const QUOTE_EXPIRY_DAYS = 14;

export const COST_MODEL_ASSUMPTIONS = [
  "Each scenario treats the entered purchase price as the illustrative dutiable-value proxy; a broker must determine the actual customs value and classification.",
  "Duty is modeled as a scenario range because vehicle classification, origin, modifications, and rules can change the applicable rate.",
  "The state-tax allowance uses only the user-supplied rate against the purchase price. It is not a state tax calculation or filing quote.",
  "Contingency is applied after the listed inclusions and represents uncertain inspection, storage, routing, documentation, and condition costs.",
] as const;

export const COST_MODEL_EXCLUSIONS = [
  "Vehicle repairs, restoration, emissions work, accessories, financing, insurance after delivery, storage beyond the scenario allowance, and penalties.",
  "Government determinations, broker/carrier quotes, local permits, and title or registration eligibility decisions.",
] as const;

function roundCurrency(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

function formatRate(rate: number): string {
  return (rate * 100).toFixed(2).replace(/\.00$/, "") + "%";
}

function isFiniteNonNegative(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

function line(
  key: CostLineItem["key"],
  label: string,
  amountUsd: number,
  formula: string,
  quoteRequired: boolean,
): CostLineItem {
  return { key, label, amountUsd: roundCurrency(amountUsd), formula, quoteRequired };
}

function resolveInput(input: CostCalculatorInput): ResolvedCostCalculatorInput {
  if (!Number.isFinite(input.purchasePriceUsd) || input.purchasePriceUsd <= 0) {
    throw new RangeError("purchasePriceUsd must be a finite number greater than zero");
  }
  if (input.stateTaxRate !== undefined && (!isFiniteNonNegative(input.stateTaxRate) || input.stateTaxRate > 1)) {
    throw new RangeError("stateTaxRate must be a finite decimal from 0 through 1");
  }
  if (input.dutyRateOverride !== undefined && (!isFiniteNonNegative(input.dutyRateOverride) || input.dutyRateOverride > 1)) {
    throw new RangeError("dutyRateOverride must be a finite decimal from 0 through 1");
  }
  if (input.titleRegistrationAllowanceUsd !== undefined && !isFiniteNonNegative(input.titleRegistrationAllowanceUsd)) {
    throw new RangeError("titleRegistrationAllowanceUsd must be a finite number greater than or equal to zero");
  }

  return {
    purchasePriceUsd: roundCurrency(input.purchasePriceUsd),
    stateTaxRate: input.stateTaxRate ?? 0,
    dutyRateOverride: input.dutyRateOverride ?? null,
    titleRegistrationAllowanceUsd: input.titleRegistrationAllowanceUsd ?? null,
  };
}

function addUtcDays(date: Date, days: number): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days));
}

function buildScenario(input: ResolvedCostCalculatorInput, scenario: CostScenario): CostScenarioResult {
  const config = SCENARIO_CONFIG[scenario];
  const dutyRate = input.dutyRateOverride ?? config.dutyRate;
  const titleRegistrationAllowanceUsd = input.titleRegistrationAllowanceUsd ?? config.titleRegistrationAllowanceUsd;
  const marineInsuranceBase = input.purchasePriceUsd + config.oceanFreightUsd;
  const dutyUsd = input.purchasePriceUsd * dutyRate;
  const stateTaxUsd = input.purchasePriceUsd * input.stateTaxRate;
  const beforeContingency = input.purchasePriceUsd
    + config.originPreparationUsd
    + config.exportInlandLogisticsUsd
    + config.oceanFreightUsd
    + marineInsuranceBase * config.marineInsuranceRate
    + dutyUsd
    + config.customsEntryAndBondUsd
    + config.portAndReleaseUsd
    + config.domesticDeliveryUsd
    + stateTaxUsd
    + titleRegistrationAllowanceUsd;
  const contingencyUsd = beforeContingency * config.contingencyRate;
  const lineItems: CostLineItem[] = [
    line("purchase-price", "Vehicle purchase price", input.purchasePriceUsd, "entered purchase price", true),
    line("origin-preparation", "Origin preparation", config.originPreparationUsd, "illustrative scenario allowance", true),
    line("export-inland-logistics", "Export and inland logistics", config.exportInlandLogisticsUsd, "illustrative scenario allowance", true),
    line("ocean-freight", "Ocean freight", config.oceanFreightUsd, "illustrative scenario allowance", true),
    line("marine-insurance", "Marine insurance", marineInsuranceBase * config.marineInsuranceRate, "(purchase price + ocean freight) × " + formatRate(config.marineInsuranceRate), true),
    line("import-duty", "Import duty", dutyUsd, "purchase price × " + formatRate(dutyRate), true),
    line("customs-entry-and-bond", "Customs entry and bond", config.customsEntryAndBondUsd, "illustrative scenario allowance", true),
    line("port-and-release", "Port and release", config.portAndReleaseUsd, "illustrative scenario allowance", true),
    line("domestic-delivery", "Domestic delivery", config.domesticDeliveryUsd, "illustrative scenario allowance", true),
    line("state-tax-allowance", "State tax allowance", stateTaxUsd, "purchase price × entered rate " + formatRate(input.stateTaxRate), true),
    line("title-registration-allowance", "Title and registration allowance", titleRegistrationAllowanceUsd, input.titleRegistrationAllowanceUsd === null ? "illustrative scenario allowance" : "entered allowance", true),
    line("contingency", "Contingency", contingencyUsd, "subtotal × " + formatRate(config.contingencyRate), false),
  ];

  return {
    scenario,
    totalUsd: roundCurrency(beforeContingency + contingencyUsd),
    lineItems,
  };
}

/**
 * Deterministic landed-cost range when an asOf date is supplied. It never
 * fetches live rates and must not be presented as a quote or guaranteed total.
 */
export function calculateLandedCost(
  input: CostCalculatorInput,
  asOf: Date = new Date(),
): LandedCostEstimate {
  if (Number.isNaN(asOf.getTime())) {
    throw new RangeError("asOf must be a valid Date");
  }

  const resolvedInput = resolveInput(input);
  const calculatedAt = new Date(Date.UTC(asOf.getUTCFullYear(), asOf.getUTCMonth(), asOf.getUTCDate()));
  const ranges = Object.fromEntries(
    SCENARIOS.map((scenario) => [scenario, buildScenario(resolvedInput, scenario)]),
  ) as Record<CostScenario, CostScenarioResult>;

  return {
    modelVersion: COST_MODEL_VERSION,
    calculatedAt: calculatedAt.toISOString(),
    input: resolvedInput,
    ranges,
    assumptions: [...COST_MODEL_ASSUMPTIONS],
    inclusions: [
      "Purchase price, origin preparation, export logistics, ocean freight, marine insurance, import-duty allowance, customs/port allowance, domestic delivery, optional tax allowance, title/registration allowance, and contingency.",
    ],
    exclusions: [...COST_MODEL_EXCLUSIONS],
    variableRateWarning: "This range uses versioned illustrative assumptions, not live carrier, broker, customs, tax, title, or insurance rates. Obtain written quotes and qualified advice before acting.",
    expiresAt: addUtcDays(calculatedAt, QUOTE_EXPIRY_DAYS).toISOString(),
    noRelianceNotice: "Informational planning estimate only; not an offer, quote, customs classification, tax determination, or guarantee of import, title, registration, or road-use eligibility.",
  };
}
