import type { Metadata } from "next";
import { ImportRoadmap } from "@/components/roadmap/import-roadmap";
import { PageShell } from "@/components/site";

export const metadata: Metadata = {
  title: "Import roadmap",
  description: "A browser-local, compliance-first checklist for planning a kei truck import and state research process.",
};

export default function RoadmapPage() {
  return (
    <PageShell>
      <section className="page-intro">
        <span className="eyebrow">Personal planning · Alpha</span>
        <h1>A calmer way to move from interest to evidence.</h1>
        <p className="lede">Use this browser-local sequence to turn a kei truck idea into a set of questions, records, and decisions worth verifying.</p>
        <p className="notice-strip"><strong>Not a filing workflow.</strong> This checklist is informational and local to your browser. It does not determine federal, state, local, title, tax, insurance, or road-use outcomes.</p>
      </section>
      <ImportRoadmap />
    </PageShell>
  );
}
