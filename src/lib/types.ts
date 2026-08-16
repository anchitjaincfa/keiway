/** Framework-independent contracts for the compliance-first KeiWay alpha. */

export const US_STATE_CODES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
] as const;

export type StateCode = (typeof US_STATE_CODES)[number];
export type RiskLabel = "lower-research-risk" | "mixed" | "higher-research-risk";
export type Confidence = "low" | "medium" | "high";
export type FreshnessStatus = "verified" | "review-due" | "stale" | "verification-needed";
export type SourceType = "official-agency" | "statute-or-rule" | "official-guidance" | "secondary" | "placeholder";

/** A link that supports research, not a guarantee that its content is current. */
export interface SourceCitation {
  id: string;
  title: string;
  authority: string;
  url: string;
  sourceType: SourceType;
  accessedAt: string;
  supports: string;
  verificationStatus: "sourced" | "needs-verification" | "placeholder";
  notes?: string;
}

export interface ResearchFreshness {
  status: FreshnessStatus;
  reviewedAt: string | null;
  nextReviewAt: string;
  ownerRole: string;
  confidence: Confidence;
  correctionRoute: string;
}

export interface RevisionEntry {
  version: string;
  changedAt: string;
  summary: string;
  changedByRole: string;
}

/** Every alpha regulatory statement remains illustrative until re-researched. */
export interface IllustrativeClaim {
  text: string;
  sourceIds: string[];
  status: "illustrative";
  verificationNote: string;
}

export interface ProcessPath {
  label: string;
  posture: IllustrativeClaim;
  likelySteps: string[];
  documentsToConfirm: string[];
  escalationTrigger: string;
}

export interface RoadUsePosture {
  label: string;
  posture: IllustrativeClaim;
  roadClassLimits: string[];
  localVariability: string[];
  questionsForLocalAuthority: string[];
}

/** Complete state-registry shape; the alpha only supplies an illustrative subset. */
export interface StateEligibilityRecord {
  id: string;
  slug: string;
  stateCode: StateCode;
  stateName: string;
  coverage: "illustrative-alpha";
  summary: string;
  riskLabel: RiskLabel;
  keyQuestions: string[];
  federalEligibility: IllustrativeClaim;
  titlePath: ProcessPath;
  registrationPath: ProcessPath;
  roadUse: RoadUsePosture;
  insuranceNotes: IllustrativeClaim;
  localVariability: IllustrativeClaim;
  sources: SourceCitation[];
  freshness: ResearchFreshness;
  revisionHistory: RevisionEntry[];
  recommendedActions: string[];
  warnings: string[];
  escalationTrigger: string;
}

export type EligibilityStatus = "eligible" | "needs-production-day" | "not-yet-eligible" | "invalid-production-month";

export interface ProductionMonthEligibility {
  status: EligibilityStatus;
  productionMonth: string;
  asOf: string;
  statutoryAgeYears: 25;
  cutoffMonth: string;
  earliestPossibleEligibilityDate: string | null;
  conservativeEligibilityDate: string | null;
  explanation: string;
  nextAction: string;
  assumptions: string[];
}

export type CostScenario = "low" | "expected" | "high";

export interface CostCalculatorInput {
  purchasePriceUsd: number;
  stateTaxRate?: number;
  /** A supplied duty rate replaces the illustrative scenario rate. */
  dutyRateOverride?: number;
  /** A supplied allowance replaces the model's state title/registration amount. */
  titleRegistrationAllowanceUsd?: number;
}

export interface CostLineItem {
  key: "purchase-price" | "origin-preparation" | "export-inland-logistics" | "ocean-freight" | "marine-insurance" | "import-duty" | "customs-entry-and-bond" | "port-and-release" | "domestic-delivery" | "state-tax-allowance" | "title-registration-allowance" | "contingency";
  label: string;
  amountUsd: number;
  formula: string;
  quoteRequired: boolean;
}

export interface CostScenarioResult {
  scenario: CostScenario;
  totalUsd: number;
  lineItems: CostLineItem[];
}

export interface ResolvedCostCalculatorInput {
  purchasePriceUsd: number;
  stateTaxRate: number;
  dutyRateOverride: number | null;
  titleRegistrationAllowanceUsd: number | null;
}

export interface LandedCostEstimate {
  modelVersion: string;
  calculatedAt: string;
  input: ResolvedCostCalculatorInput;
  ranges: Record<CostScenario, CostScenarioResult>;
  assumptions: string[];
  inclusions: string[];
  exclusions: string[];
  variableRateWarning: string;
  expiresAt: string;
  noRelianceNotice: string;
}