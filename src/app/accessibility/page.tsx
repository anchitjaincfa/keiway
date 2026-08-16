import { DisclosureNotice } from "@/components/trust/DisclosureNotice";

const commitments = [
  ["Keyboard-first controls", "Interactive controls are native links, buttons, inputs, details elements, and tables where appropriate so they can be reached and operated without a pointer."],
  ["Semantic structure", "Pages use landmark regions, headings, labels, tables with headers, status messages, and text alternatives for decorative graphics."],
  ["Legible states", "Status is paired with words, not color alone. The visual system is intended to support readable contrast, focus indication, responsive reflow, and reduced motion preferences."],
  ["Feedback loop", "An alpha can have gaps. Reports that identify the page, task, device, browser, assistive technology, and barrier are especially useful."],
];

export default function AccessibilityPage() {
  return (
    <main className="page-shell policy-page">
      <section className="page-hero page-hero-compact"><div className="hero-copy"><p className="eyebrow">Accessibility</p><h1>Clear decisions should be available to more people.</h1><p className="hero-intro">KeiWay is building the alpha around semantic HTML, native interactions, responsive layout, and plain-language boundaries.</p></div><div className="hero-aside"><p className="small-label">Current commitment</p><p>This statement describes product intent and ongoing work; it is not a certification or claim of complete conformance.</p></div></section>
      <section className="page-section"><DisclosureNotice title="Need another way to use the information?" variant="info">Contact KeiWay with the page and task you are trying to complete. Do not include sensitive documents or personal financial information in an accessibility report.</DisclosureNotice></section>
      <section className="page-section"><div className="card-grid">{commitments.map(([title, copy], index) => <article className="trust-card" key={title}><span className="trust-card-number">0{index + 1}</span><h2>{title}</h2><p>{copy}</p></article>)}</div></section>
      <section className="page-section policy-prose"><h2>Known alpha boundaries</h2><p>Information changes, browser settings, device capabilities, network conditions, and third-party email applications can affect an experience. The browser-local plan depends on local storage, and the concierge action relies on your email client.</p><h2>Report an accessibility barrier</h2><p>Describe the page, the task, what happened, and the technology you were using. KeiWay will use that context to prioritize a repair or provide an alternative path where practical.</p><a className="button" href="mailto:hello@keiway.co?subject=KeiWay%20accessibility%20feedback">Email accessibility feedback</a></section>
    </main>
  );
}
