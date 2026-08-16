import Link from "next/link";
import { PageShell } from "@/components/site";

const routes = [
  { number: "01", title: "Know the rules", body: "Check the federal production-month gate, then read a state answer with its sources, freshness, and open questions.", href: "/check", label: "Run eligibility check" },
  { number: "02", title: "Price the whole path", body: "Turn a vehicle price into a transparent low, expected, and high landed-cost scenario before you commit.", href: "/calculator", label: "Plan landed cost" },
  { number: "03", title: "Build your import route", body: "Use a calm, dependency-aware checklist from seller verification to insurance and local registration.", href: "/roadmap", label: "Open roadmap" },
  { number: "04", title: "Escalate with context", body: "When a rule is uncertain, send a well-scoped sourcing or concierge inquiry rather than guessing.", href: "/concierge", label: "Request next steps" },
];

export default function HomePage() {
  return (
    <PageShell>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> Compliance-first import planning</p>
          <h1 className="hero-title">Know the road <em>before</em> you import.</h1>
          <p>KeiWay makes the decisions around a Japanese kei truck more legible: eligibility, state treatment, landed cost, documents, and the right moment to bring in a qualified professional.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/check">Check your path <span aria-hidden="true">&rarr;</span></Link>
            <Link className="button button-light" href="/states">Explore the registry</Link>
          </div>
          <div className="proof-row" aria-label="Product trust principles">
            <span className="proof-pill"><b>25-year</b> gate first</span>
            <span className="proof-pill"><b>Source</b> trails visible</span>
            <span className="proof-pill"><b>Ranges</b>, not promises</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Illustrative kei truck on a mountain road">
          <div className="truck-scene">
            <span className="scene-label">Illustrative only</span>
            <span className="scene-sun" />
            <span className="scene-mountain" />
            <span className="scene-mountain second" />
            <span className="road" />
            <div className="truck">
              <span className="truck-bed" /><span className="truck-cab" /><span className="truck-window" /><span className="truck-light" />
              <span className="wheel one" /><span className="wheel two" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div><p className="eyebrow">A calmer buying decision</p><h2 className="section-title">Every major question, in the order it matters.</h2></div>
          <p className="section-description">A guide is useful only when it says what it knows, what it cannot know, and what should happen next.</p>
        </div>
        <div className="route-grid">
          {routes.map((route) => (
            <Link href={route.href} className="route-card" key={route.number}>
              <span className="route-number">{route.number}</span>
              <h3>{route.title}</h3>
              <p>{route.body}</p>
              <span>{route.label} &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="trust-band">
        <div className="trust-copy">
          <p className="eyebrow">Built for consequential decisions</p>
          <h2>Trust is a product feature, not a footer link.</h2>
          <p>Rules vary by jurisdiction and can change. Costs are estimates until quoted. KeiWay shows the source trail, the review status, the calculation assumptions, and the moment to stop and verify.</p>
          <Link className="button button-accent" href="/resources">See our methodology</Link>
        </div>
        <div className="trust-list">
          <div className="trust-item"><b>Source first</b>Every state view exposes source type, reviewed date, and a correction path.</div>
          <div className="trust-item"><b>Bounded claims</b>No product screen should look like legal, title, customs, or insurance advice.</div>
          <div className="trust-item"><b>Visible uncertainty</b>Local variation and stale data are reasons to escalate, not details to hide.</div>
        </div>
      </section>

      <section className="cta-strip">
        <h2>Start with the one fact that changes the whole plan: when was your truck produced?</h2>
        <Link className="button button-dark" href="/check">Check eligibility &rarr;</Link>
      </section>
    </PageShell>
  );
}
