"use client";

import { useEffect, useState } from "react";

const storageKey = "keiway.local-plan.v1";
const vehicles = [
  { id: "farm-runabout", title: "Compact farm runabout", production: "October 2000 or earlier", profile: "Two-seat cab · short bed · four-wheel drive", use: "A property-first brief for light chores and low-speed internal roads.", questions: ["Can this production month be documented?", "Is the intended property use truly off-road?", "What local road access would still be prohibited?"] },
  { id: "town-errand", title: "Town errand vehicle", production: "October 2000 or earlier", profile: "Two-seat cab · weather cover · compact cargo", use: "A short-trip brief where state and municipality must be evaluated before any purchase decision.", questions: ["Does the state offer a title path?", "Would registration establish any road-use right?", "Which municipal streets or speed zones are excluded?"] },
  { id: "fleet-utility", title: "Small-site utility vehicle", production: "October 2000 or earlier", profile: "Two-seat cab · enclosed tools · low annual mileage", use: "A facilities-use brief that prioritizes insurance, serviceability, and controlled-site conditions.", questions: ["Does the insurer support the described use?", "Who confirms the site policy?", "Which replacement parts are realistic to keep on hand?"] },
];

type StoredPlan = { examples?: string[]; updatedAt?: string };

function readPlan(): StoredPlan {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as StoredPlan) : {};
  } catch { return {}; }
}

export function ExampleVehicleExplorer() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [message, setMessage] = useState("Choose an illustrative brief to add it to this browser's local plan.");

  useEffect(() => { setSavedIds(readPlan().examples ?? []); }, []);

  function toggleVehicle(id: string) {
    const current = readPlan();
    const next = (current.examples ?? []).includes(id) ? (current.examples ?? []).filter((saved) => saved !== id) : [...(current.examples ?? []), id];
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ ...current, examples: next, updatedAt: new Date().toISOString() }));
      setSavedIds(next);
      setMessage(next.includes(id) ? "Illustrative brief saved locally. You can refine it on the Saved plan page." : "Illustrative brief removed from this browser's local plan.");
    } catch { setMessage("Your browser did not allow local saving. You can still use these questions as a planning brief."); }
  }

  return (
    <section className="examples-workspace" aria-labelledby="illustrative-examples">
      <div className="section-heading">
        <div><p className="section-eyebrow">Illustrative criteria cards</p><h2 id="illustrative-examples">Start with the job, not a listing.</h2></div>
        <p className="section-intro">These are not live inventory, offers, valuations, or purchase recommendations. They are reusable scopes for conversations with qualified sources.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{message}</p>
      <div className="card-grid examples-grid">
        {vehicles.map((vehicle) => {
          const saved = savedIds.includes(vehicle.id);
          return (
            <article className="example-card" key={vehicle.id}>
              <div className="example-vehicle-shape" aria-hidden="true"><span className="example-cab" /><span className="example-bed" /><span className="example-wheel example-wheel-front" /><span className="example-wheel example-wheel-rear" /></div>
              <div className="card-label-row"><span className="data-chip">Illustrative only</span><span className="data-chip data-chip-muted">{vehicle.production}</span></div>
              <h3>{vehicle.title}</h3><p className="example-profile">{vehicle.profile}</p><p>{vehicle.use}</p>
              <div className="example-questions"><p className="small-label">Questions before sourcing</p><ul>{vehicle.questions.map((question) => <li key={question}>{question}</li>)}</ul></div>
              <button className={saved ? "button button-secondary is-saved" : "button button-secondary"} type="button" onClick={() => toggleVehicle(vehicle.id)} aria-pressed={saved}>{saved ? "Saved to local plan" : "Save illustrative brief"}</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
