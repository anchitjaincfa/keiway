# KeiWay Product Plan

## Product
KeiWay is a compliance-first planning and concierge workspace for US buyers of Japanese kei trucks. It answers: federal production-month eligibility, state title/registration/road-use treatment, realistic landed cost, next documents and decisions, and when to escalate to a qualified professional.

It is not a government site, dealer, customs broker, title agency, insurer, lender, or law firm. The alpha provides information, workflows, estimates, and an optional privacy-minimized inquiry. It cannot process a purchase, accept payment, take identity documents, submit filings, guarantee legal results, or display illustrative content as live inventory.

## Review decisions
Four Claude debate rounds produced these non-negotiables:
- Gate every flow with the federal 25-year production-month question before state treatment.
- Treat state treatment as a matrix: import eligibility, title path, registration path, road use, road class limits, local variability, and escalation.
- Version every state rule record with official source link, source type, reviewed date, confidence, owner, next review, revision history, and correction route.
- Produce cost ranges, never guaranteed totals. Show formula version, inputs, assumptions, inclusions, excluded items, variable-rate warning, expiry, and contingency.
- Mark every example vehicle as illustrative in the card, use generic imagery, never expose purchasing UI, and turn the action into a sourcing brief.
- Keep the app static and Git-versioned. State data and pricing model are immutable JSON. Do not add a database until volume or workflow proves one is necessary.
- Keep the contact boundary thin: only explicit consent and minimum fields, no persistence, documented service hours, and a mailto fallback.
- Escalate regulated questions to qualified partners. Do not claim legal advice, brokerage, dealership, title agency, government affiliation, or live integration.

## Users and outcomes
| User | Outcome |
| --- | --- |
| Curious buyer | Learns if the idea is plausible in their intended state in under two minutes. |
| Committed buyer | Builds a browser-local budget, checklist, and sourcing brief. |
| Property owner | Understands off-road versus on-road constraints and local questions. |
| Concierge operator | Receives a consented, qualified request. |
| Registry researcher | Can see freshness, evidence, history, and correction status. |

## Routes
- /: premium landing page, value, trust, FAQ, conversion paths.
- /check: production-month gate, state outcome matrix, next actions.
- /states: searchable map and directory.
- /states/[slug]: matrix, sources, freshness, restrictions, questions, compare action.
- /calculator: low, expected, and high landed-cost scenarios with disclosure.
- /roadmap: import sequence and browser-local checklist.
- /examples: illustrative criteria cards and sourcing brief.
- /plan: saved local state, comparison, estimate, checklist, and next actions.
- /concierge: scoped inquiry plus mailto fallback.
- /resources: methodology, glossary, articles, FAQ, disclaimer.
- /ops: public research freshness and governance preview.
- /privacy, /terms, /accessibility: policy and quality pages.
- /api/health: deployment health response.
- /api/inquiry: disabled or explicit mock in this credential-free alpha.

## State data contract
Each record has identity, display summary, risk label, key questions, eligibility explanation, title path, registration path, road use posture, road-class limits, insurance notes, local variability, sources, reviewed date, confidence, owner role, next review, revision history, actions, warnings, and escalation trigger.

The alpha ships a clearly labelled illustrative subset; it must never claim nationwide completeness. The schema supports all fifty states once a research operation exists.

## Cost calculator
Inputs are bounded and formulas live in versioned pricing configuration. The result presents low, expected, and high total; timestamp; complete breakdown; source/model version; quote-required fees; exclusions; and a no-reliance notice. It never calls a live rate service or presents a duty, freight rate, tax, or registration fee as authoritative.

## Experience
The design is a credible logistics control tower, not an auto marketplace: warm canvas, deep forest trust color, cobalt actions, editorial headline type, readable data type, source badges, scenario bands, timeline rails, responsive grid, keyboard focus, reduced motion, contrast-safe status, and semantic controls.

## Shipped alpha
- landing, checker, map, details, compare, calculator, roadmap, examples, saved plan, concierge, resources, policies, ops preview
- seeded registry, deterministic math, browser-local preferences, feature flags, error/empty states
- responsive UI, metadata, sitemap, robots, Open Graph, JSON-LD, health route
- TypeScript/lint/build checks, eligibility and calculator unit tests, UI smoke coverage, accessibility checks

## Deferred integrations
All-state research operation; official DMV/customs sources; auction/dealer/VIN feeds; accounts; database; uploads; documents; payments; CRM; notifications; insurance/lender/broker/carrier/title partners; and generated regulatory advice.

## Architecture
Next.js App Router with TypeScript and static-first data. Layers are primitives, workflow/data components, route composition, schemas, JSON data, deterministic utilities, and versioned browser-local state. No secrets in source or browser. All unavailable integrations are visibly unavailable rather than simulated.

## Security and operations
Never collect drivers licenses, SSNs, signatures, payment data, or customs documents. Analytics are disabled by default. Any contact flow needs validation, consent, purpose/retention text, spam boundary, and fallback. Content changes require a research checklist. The product visualizes verified, review-due, and stale states. Incident, takedown, and source-correction runbooks precede public marketing.

## Quality gates
- Production build, TypeScript, and lint pass.
- Major flows work on desktop and narrow mobile screens.
- Tests cover production-month boundary and invalid/low/expected/high cost cases.
- Every sample card says illustrative; every state view has source and reviewed date.
- Footer reaches methodology, policies, and disclaimer.
- Primary interactions work by keyboard.
- Health route succeeds after Vercel deployment.

## Build sequence
1. Repo governance, setup, design tokens, data schemas, test harness.
2. Eligibility and calculator logic plus seeded data.
3. Landing, checker, map, state detail, calculator, roadmap.
4. Examples, saved plan, concierge, resources, policies, ops preview.
5. Quality, accessibility, metadata, Claude review, fixes, deploy, smoke test.

## Beta learning
Measure eligibility completion, calculator completion, saved-plan usage, state-research expansion, concierge intent/abandonment, trust feedback, correction requests, and data freshness SLA. Public promotion waits for qualified research and referral operations.