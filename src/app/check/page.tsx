import type { Metadata } from "next";
import { EligibilityChecker } from "@/components/checker/eligibility-checker";
import { PageShell } from "@/components/site";

export const metadata: Metadata = {
  title: "Eligibility check",
  description: "Use the production-month gate and an illustrative state-treatment matrix to plan next research steps.",
};

export default function CheckPage() {
  return (
    <PageShell>
      <section className="page-intro">
        <span className="eyebrow">Planning tool · Alpha</span>
        <h1>Know the road before you import.</h1>
        <p className="lede">Start with the production-month screen, then separate the state questions that can shape title, registration, and real-world road use.</p>
        <p className="notice-strip"><strong>Illustrative, not authoritative.</strong> KeiWay does not provide legal, customs, title, or registration advice. Confirm facts with current official sources and qualified professionals.</p>
      </section>
      <EligibilityChecker />
    </PageShell>
  );
}
