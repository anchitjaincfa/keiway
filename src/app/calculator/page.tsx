import type { Metadata } from "next";
import { LandedCostCalculator } from "@/components/calculator/landed-cost-calculator";
import { PageShell } from "@/components/site";

export const metadata: Metadata = {
  title: "Cost planner",
  description: "Model illustrative lower, expected, and higher landed-cost scenarios for a kei truck plan.",
};

export default function CalculatorPage() {
  return (
    <PageShell>
      <section className="page-intro">
        <span className="eyebrow">Budgeting tool · Alpha</span>
        <h1>See the uncertainty before it becomes a surprise.</h1>
        <p className="lede">Turn your assumptions into a transparent low, expected, and high planning range—without pretending to have live fees or freight rates.</p>
        <p className="notice-strip"><strong>Planning estimate only.</strong> Do not use this output as a quote or a customs, tax, registration, finance, or insurance calculation.</p>
      </section>
      <LandedCostCalculator />
    </PageShell>
  );
}
