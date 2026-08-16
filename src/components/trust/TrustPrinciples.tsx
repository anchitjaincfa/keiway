const principles = [
  ["01", "Production month before everything", "Federal eligibility begins with the vehicle's production month—not a model year, auction label, or seller claim."],
  ["02", "State rules stay separate", "A federally eligible vehicle can still face a different title, registration, road-use, insurance, or local-road outcome."],
  ["03", "Ranges instead of promises", "Planning estimates show assumptions and exclusions. A quote or an authority may change the actual outcome."],
] as const;

export function TrustPrinciples() {
  return (
    <section className="trust-principles" aria-labelledby="trust-principles-title">
      <p className="section-eyebrow">The KeiWay standard</p>
      <h2 id="trust-principles-title">A plan is useful only when its limits are visible.</h2>
      <div className="trust-grid">
        {principles.map(([number, title, copy]) => (
          <article className="trust-card" key={number}>
            <span className="trust-card-number">{number}</span><h3>{title}</h3><p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
