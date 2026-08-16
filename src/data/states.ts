import type {
  IllustrativeClaim,
  RiskLabel,
  SourceCitation,
  StateCode,
  StateEligibilityRecord,
} from "../lib/types";

export const STATE_DATA_DISCLAIMER = "KeiWay's alpha state directory is a deliberately limited, illustrative research workspace—not a nationwide registry or legal, customs, tax, title, registration, insurance, or road-use determination. Verify current rules with the cited authority and a qualified professional before purchase, shipment, titling, registration, or use.";

const ALPHA_REVIEW_DATE = "2026-08-15";
const NEXT_REVIEW_DATE = "2026-09-15";
const VERIFICATION_NOTE = "Alpha placeholder: verify the current primary authority, vehicle classification, local rules, and the buyer's facts before relying on this statement.";

function illustrative(text: string, sourceIds: string[]): IllustrativeClaim {
  return { text, sourceIds, status: "illustrative", verificationNote: VERIFICATION_NOTE };
}

function federalSource(): SourceCitation {
  return {
    id: "nhtsa-importing-vehicle",
    title: "Importing a Vehicle",
    authority: "National Highway Traffic Safety Administration",
    url: "https://www.nhtsa.gov/importing-vehicle",
    sourceType: "official-agency",
    accessedAt: ALPHA_REVIEW_DATE,
    supports: "Federal import research starting point, including the separate 25-year timing screen.",
    verificationStatus: "needs-verification",
    notes: "The alpha does not treat this link as a determination for any individual vehicle.",
  };
}

function stateSource(id: string, title: string, authority: string, url: string): SourceCitation {
  return {
    id,
    title,
    authority,
    url,
    sourceType: "official-agency",
    accessedAt: ALPHA_REVIEW_DATE,
    supports: "Illustrative state-research starting point only.",
    verificationStatus: "needs-verification",
    notes: "URL and applicability require re-verification before publication or reliance.",
  };
}

interface SeedState {
  id: string;
  slug: string;
  stateCode: StateCode;
  stateName: string;
  summary: string;
  riskLabel: RiskLabel;
  source: SourceCitation;
  titleText: string;
  registrationText: string;
  roadUseText: string;
}

function buildState(seed: SeedState): StateEligibilityRecord {
  const sourceIds = ["nhtsa-importing-vehicle", seed.source.id];
  return {
    id: seed.id,
    slug: seed.slug,
    stateCode: seed.stateCode,
    stateName: seed.stateName,
    coverage: "illustrative-alpha",
    summary: seed.summary,
    riskLabel: seed.riskLabel,
    keyQuestions: [
      "What is the exact production day, and has the federal 25-year timing screen been satisfied?",
      "How will the receiving authority classify this specific vehicle and its modifications?",
      "Which title, inspection, tax, insurance, local-road, and equipment requirements apply at the buyer's address?",
    ],
    federalEligibility: illustrative(
      "Federal production-month timing is evaluated before state research. A positive timing screen does not establish customs, emissions, title, registration, or road-use eligibility.",
      ["nhtsa-importing-vehicle"],
    ),
    titlePath: {
      label: "Illustrative title research path",
      posture: illustrative(seed.titleText, sourceIds),
      likelySteps: [
        "Confirm the authority's current classification and application path for this vehicle.",
        "Ask which origin, entry, ownership, inspection, and translation documents are required.",
        "Obtain a written or documented answer for the exact vehicle before committing funds.",
      ],
      documentsToConfirm: ["Original ownership/export documents", "Federal entry documentation", "Vehicle identification and production-date evidence", "Any required inspection or equipment records"],
      escalationTrigger: "Any classification uncertainty, unusual VIN/document format, missing production evidence, or request for an exception.",
    },
    registrationPath: {
      label: "Illustrative registration research path",
      posture: illustrative(seed.registrationText, sourceIds),
      likelySteps: [
        "Verify title outcome before assuming a registration path exists.",
        "Confirm tax, insurance, inspection, plate, and use-restriction requirements for the buyer's address.",
        "Preserve written answers and quoted fees in the sourcing brief.",
      ],
      documentsToConfirm: ["Title or ownership record", "Insurance evidence if required", "Tax/fee evidence", "Inspection or equipment evidence if required"],
      escalationTrigger: "A title outcome that does not clearly support the intended registration or any advice that conflicts across offices.",
    },
    roadUse: {
      label: "Illustrative road-use posture",
      posture: illustrative(seed.roadUseText, sourceIds),
      roadClassLimits: [
        "Do not infer on-road permission from import or title status.",
        "Confirm any speed, roadway, access-control, equipment, or municipal restrictions with the responsible authority.",
      ],
      localVariability: [
        "County, city, neighborhood, campus, private-property, and enforcement practices can vary.",
        "Local rules and the vehicle's equipment/configuration can change the result.",
      ],
      questionsForLocalAuthority: [
        "Is this exact vehicle category permitted on the roads I intend to use?",
        "Which road classes, speeds, equipment, inspection, and operator requirements apply?",
        "Is any local permit, ordinance, or restriction relevant at my address?",
      ],
    },
    insuranceNotes: illustrative(
      "Availability and underwriting are vehicle-, use-, address-, and carrier-specific; obtain a written binding path before relying on a registration plan.",
      sourceIds,
    ),
    localVariability: illustrative(
      "State-level pages may not resolve local road, inspection, tax, or administrative practice. Confirm the buyer's actual location and intended use.",
      sourceIds,
    ),
    sources: [federalSource(), seed.source],
    freshness: {
      status: "verification-needed",
      reviewedAt: null,
      nextReviewAt: NEXT_REVIEW_DATE,
      ownerRole: "State registry researcher",
      confidence: "low",
      correctionRoute: "Send a source correction through the KeiWay concierge or public correction channel; no record is treated as current until a research owner verifies it.",
    },
    revisionHistory: [{ version: "alpha-2026.08.0", changedAt: ALPHA_REVIEW_DATE, summary: "Created illustrative seed record with verification-required source metadata.", changedByRole: "Product research" }],
    recommendedActions: [
      "Run the production-month timing screen and collect production-date evidence.",
      "Contact the cited state and local authorities with the exact vehicle and intended use.",
      "Obtain broker, carrier, insurer, and title/registration guidance before purchase or shipment.",
    ],
    warnings: [STATE_DATA_DISCLAIMER, "No entry in this directory is a statement that a vehicle can be imported, titled, registered, insured, or used on public roads."],
    escalationTrigger: "Escalate to a qualified customs, title, legal, insurance, or local-authority professional when an answer affects purchase, import, title, registration, or road use.",
  };
}

export const stateRegistry: readonly StateEligibilityRecord[] = Object.freeze([
  buildState({
    id: "state-ca", slug: "california", stateCode: "CA", stateName: "California", riskLabel: "higher-research-risk",
    summary: "Illustrative California research card. Treat classification, emissions, title, registration, and intended use as separate questions requiring current confirmation.",
    source: stateSource("ca-dmv-out-of-state", "Registering Vehicles Purchased Out of State", "California Department of Motor Vehicles", "https://www.dmv.ca.gov/portal/vehicle-registration/new-registration/registering-vehicles-purchased-out-of-state/"),
    titleText: "Use the DMV page only as a starting point; ask how the exact imported vehicle, documentation, and any equipment or emissions requirements are treated.",
    registrationText: "Do not assume an out-of-state registration workflow applies to an imported vehicle; obtain the current path and fee/inspection requirements for the exact case.",
    roadUseText: "Confirm state and local road-use restrictions independently of any title or registration discussion.",
  }),
  buildState({
    id: "state-fl", slug: "florida", stateCode: "FL", stateName: "Florida", riskLabel: "mixed",
    summary: "Illustrative Florida research card. Establish the exact agency process, local use constraints, and documents for the vehicle and buyer before planning a purchase.",
    source: stateSource("flhsmv-vehicle-checklist", "Motor Vehicle Information Checklist", "Florida Highway Safety and Motor Vehicles", "https://www.flhsmv.gov/motor-vehicles-tags-titles/motor-vehicle-information-checklist/"),
    titleText: "Ask the title authority how it classifies the exact vehicle and imported ownership/entry documents; this alpha does not infer a title outcome.",
    registrationText: "Confirm the registration sequence, tax/fee treatment, insurance evidence, and any inspection/equipment requirements for the buyer's address.",
    roadUseText: "Verify permitted roadway and local use with the responsible authority; do not infer a road-use result from registration research alone.",
  }),
  buildState({
    id: "state-me", slug: "maine", stateCode: "ME", stateName: "Maine", riskLabel: "mixed",
    summary: "Illustrative Maine research card. Use current BMV guidance to frame questions, then verify title, registration, municipal, and use requirements for the exact vehicle.",
    source: stateSource("maine-bmv-title", "Vehicle Title Information", "Maine Bureau of Motor Vehicles", "https://www.maine.gov/sos/bmv/vehicle-title.html"),
    titleText: "Confirm whether the exact imported vehicle and its documents fit the current BMV title path; do not rely on general title guidance as an eligibility decision.",
    registrationText: "Ask which registration, tax, inspection, insurance, and document requirements apply after the title research is resolved.",
    roadUseText: "Confirm the intended roads and local rules with the appropriate state or local authority before relying on any road-use expectation.",
  }),
  buildState({
    id: "state-tx", slug: "texas", stateCode: "TX", stateName: "Texas", riskLabel: "higher-research-risk",
    summary: "Illustrative Texas research card. Resolve current mini-truck, classification, title, registration, and road-use treatment with the relevant state and local authorities before acting.",
    source: stateSource("txdmv-mini-trucks", "Mini-Trucks", "Texas Department of Motor Vehicles", "https://www.txdmv.gov/motorists/buying-or-selling-a-vehicle/mini-trucks"),
    titleText: "Use the TxDMV mini-truck page as a question list, not an outcome. Confirm how the exact imported vehicle and its documents are classified today.",
    registrationText: "Verify whether a title outcome supports the buyer's intended registration and obtain current direction on fees, insurance, inspections, and documents.",
    roadUseText: "Ask the responsible state and local authorities which roads and uses are permitted for the exact vehicle; do not infer permission from a general category label.",
  }),
  buildState({
    id: "state-wa", slug: "washington", stateCode: "WA", stateName: "Washington", riskLabel: "mixed",
    summary: "Illustrative Washington research card. Confirm the current title/registration classification, inspection/document process, and road-use treatment for the exact vehicle and address.",
    source: stateSource("wa-dol-registration", "Vehicle Registration", "Washington State Department of Licensing", "https://dol.wa.gov/vehicles-and-boats/vehicle-registration"),
    titleText: "Ask the Department of Licensing or the appropriate inspection authority which current title path, classification, and evidence are required for the exact imported vehicle.",
    registrationText: "Verify the complete registration path, including title dependency, taxes/fees, insurance, inspection, and equipment requirements.",
    roadUseText: "Confirm roadway, speed, equipment, local-ordinance, and intended-use limits with the authorities responsible for the actual route and address.",
  }),
]);

export const illustrativeStateCodes: readonly StateCode[] = Object.freeze(stateRegistry.map((record) => record.stateCode));

export const stateBySlug: Readonly<Record<string, StateEligibilityRecord>> = Object.freeze(
  Object.fromEntries(stateRegistry.map((record) => [record.slug, record])),
);

export function getStateByCode(stateCode: string): StateEligibilityRecord | undefined {
  const normalizedCode = stateCode.trim().toUpperCase();
  return stateRegistry.find((record) => record.stateCode === normalizedCode);
}

export function getStateBySlug(slug: string): StateEligibilityRecord | undefined {
  return stateBySlug[slug.trim().toLowerCase()];
}