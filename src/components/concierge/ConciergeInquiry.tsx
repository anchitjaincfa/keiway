"use client";

import { useState, type FormEvent } from "react";

type Inquiry = { name: string; email: string; state: string; useCase: string; question: string; contactPreference: string; consent: boolean };
const initialInquiry: Inquiry = { name: "", email: "", state: "", useCase: "", question: "", contactPreference: "Email", consent: false };

function toMailto(inquiry: Inquiry) {
  const lines = [
    "Name: " + inquiry.name, "Email: " + inquiry.email, "Intended state: " + inquiry.state,
    "Use case: " + inquiry.useCase, "Contact preference: " + inquiry.contactPreference, "",
    "Question:", inquiry.question, "", "Consent: I asked KeiWay to use these minimum details to respond to this scoped planning inquiry.",
  ];
  return "mailto:hello@keiway.co?subject=" + encodeURIComponent("KeiWay scoped planning inquiry") + "&body=" + encodeURIComponent(lines.join("\n"));
}

export function ConciergeInquiry() {
  const [inquiry, setInquiry] = useState<Inquiry>(initialInquiry);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update<K extends keyof Inquiry>(key: K, value: Inquiry[K]) { setInquiry((current) => ({ ...current, [key]: value })); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!inquiry.name.trim() || !inquiry.email.trim() || !inquiry.state.trim() || !inquiry.useCase.trim() || !inquiry.question.trim()) { setError("Please complete the required fields so your question has enough context."); return; }
    if (!inquiry.consent) { setError("Please confirm the limited-use consent before opening your email client."); return; }
    setError(""); setSent(true); window.location.href = toMailto(inquiry);
  }

  if (sent) return (
    <section className="concierge-confirmation" aria-labelledby="inquiry-ready">
      <p className="section-eyebrow">Your choice controls the handoff</p><h2 id="inquiry-ready">Your email draft is ready.</h2>
      <p>KeiWay has not stored this inquiry. Your email client should open with the minimum details you approved; send it only if the draft looks right.</p>
      <a className="button" href={toMailto(inquiry)}>Open the email draft again</a><button className="button button-secondary" type="button" onClick={() => setSent(false)}>Edit the details</button>
    </section>
  );

  return (
    <form className="concierge-form form-card" onSubmit={submit} noValidate aria-labelledby="inquiry-form-title">
      <div className="form-heading"><p className="section-eyebrow">Minimum-detail inquiry</p><h2 id="inquiry-form-title">What decision are you trying to make?</h2><p>Do not send identification, payment details, vehicle documents, VINs, addresses, or other sensitive materials. This alpha does not accept uploads.</p></div>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <div className="form-grid">
        <label className="form-field"><span>Your name <em aria-hidden="true">*</em></span><input required value={inquiry.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" /></label>
        <label className="form-field"><span>Email <em aria-hidden="true">*</em></span><input required type="email" value={inquiry.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" /></label>
        <label className="form-field"><span>Intended state <em aria-hidden="true">*</em></span><input required value={inquiry.state} onChange={(event) => update("state", event.target.value)} autoComplete="address-level1" placeholder="For example: Colorado" /></label>
        <label className="form-field"><span>Primary use case <em aria-hidden="true">*</em></span><input required value={inquiry.useCase} onChange={(event) => update("useCase", event.target.value)} placeholder="For example: small farm chores" /></label>
        <label className="form-field form-field-full"><span>Your scoped question <em aria-hidden="true">*</em></span><textarea required rows={5} maxLength={1000} value={inquiry.question} onChange={(event) => update("question", event.target.value)} placeholder="For example: I need help identifying which questions to ask about a documented 2000 production month and county-road use." /><small>{inquiry.question.length}/1000 characters</small></label>
        <label className="form-field"><span>Reply preference</span><select value={inquiry.contactPreference} onChange={(event) => update("contactPreference", event.target.value)}><option>Email</option><option>Phone only if needed</option></select></label>
      </div>
      <label className="consent-field"><input type="checkbox" checked={inquiry.consent} onChange={(event) => update("consent", event.target.checked)} /><span>I consent to use of these minimum details solely to reply to this scoped inquiry. I understand not to include sensitive documents or personal financial information.</span></label>
      <div className="form-actions"><button className="button" type="submit">Create email inquiry</button><p className="microcopy">This opens your email app as a deliberate fallback. It does not submit a web form or promise a response time.</p></div>
    </form>
  );
}
