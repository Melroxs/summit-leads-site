"use client";

import Link from "next/link";

const humanServices = [
  "Inbound homeowner lead follow-up",
  "Roof inspection appointment setting",
  "Estimate and older-lead reactivation",
  "CRM updates, pipeline hygiene and reporting",
];

const aiServices = [
  "AI voice receptionist and lead capture",
  "Missed-call text-back workflows",
  "Lead qualification and appointment routing",
  "CRM integrations and automated follow-up",
];

const packages = [
  {
    name: "Lead Conversion",
    price: "$500–$1,500/mo",
    note: "Human-led support",
    detail: "Outsourced lead follow-up, appointment setting and CRM support, scoped to your lead volume and coverage needs.",
  },
  {
    name: "AI Receptionist",
    price: "$300–$750/mo",
    note: "+ $750–$2,500 initial setup",
    detail: "AI call handling, missed-call recovery, lead qualification and integrations. Setup is priced according to workflow and integration complexity.",
  },
  {
    name: "Roofing Growth",
    price: "$1,250–$1,750/mo",
    note: "+ AI setup fee of $750–$2,500",
    detail: "A combined human appointment-setting and AI follow-up solution for contractors who want people and automation working together.",
  },
  {
    name: "Dedicated Sales Support",
    price: "$2,000–$3,000+/mo",
    note: "Custom scope",
    detail: "More dedicated appointment-setting coverage, CRM management, automation and performance reporting for growing teams.",
  },
];

export default function RoofingGrowthPage() {
  return (
    <main className="roofing-page">
      <style>{`
        .roofing-page{--r-ink:#102638;--r-navy:#0b1b29;--r-mint:#b9e7d7;--r-lime:#d5f36a;--r-paper:#f6f7f3;--r-muted:#687681;background:var(--r-paper);color:var(--r-ink);font-family:Arial,Helvetica,sans-serif}
        .roofing-page *{box-sizing:border-box}.roofing-wrap{max-width:1180px;margin:auto;padding:0 28px}
        .roofing-top{background:var(--r-navy);color:white;padding:86px 0 78px;position:relative;overflow:hidden}
        .roofing-eyebrow{font-size:11px;letter-spacing:.15em;color:var(--r-mint);font-weight:700;text-transform:uppercase}
        .roofing-top h1{font-size:clamp(42px,7vw,76px);line-height:1.04;letter-spacing:-.055em;max-width:850px;margin:24px 0}
        .roofing-top h1 em{font-style:normal;color:var(--r-mint)}.roofing-top p{font-size:17px;line-height:1.8;color:#c4d0d5;max-width:690px}
        .roofing-actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}.roofing-btn{display:inline-block;padding:15px 20px;background:var(--r-lime);color:#17252b;font-weight:700;font-size:13px;border-radius:3px}.roofing-btn.secondary{background:transparent;border:1px solid #6a828b;color:white}
        .roofing-section{padding:76px 0}.roofing-section.soft{background:#eef2ed}.roofing-heading{font-size:clamp(32px,4.5vw,48px);letter-spacing:-.05em;margin:15px 0}.roofing-lede{max-width:720px;line-height:1.8;color:var(--r-muted)}
        .roofing-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:35px}.roofing-panel{background:white;padding:28px;border:1px solid #dfe5e1;border-radius:6px}.roofing-panel h3{font-size:23px;margin:0 0 12px;letter-spacing:-.03em}.roofing-panel p{line-height:1.75;color:var(--r-muted);font-size:14px}.roofing-panel ul{padding-left:20px;line-height:2;color:#465a61;font-size:14px}
        .roofing-price-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:32px}.roofing-price-card{background:white;border:1px solid #dfe5e1;padding:25px;border-radius:6px}.roofing-price-card h3{font-size:20px;margin:0 0 12px}.roofing-price{font-size:26px;font-weight:800;letter-spacing:-.04em}.roofing-note{font-size:12px;font-weight:700;color:#648d78;margin:8px 0 15px}.roofing-price-card p{font-size:14px;line-height:1.75;color:var(--r-muted)}
        .roofing-pilot{background:var(--r-navy);color:white;border-radius:8px;padding:32px;display:flex;align-items:center;justify-content:space-between;gap:25px;margin-top:35px}.roofing-pilot h3{font-size:27px;margin:0 0 10px}.roofing-pilot p{max-width:650px;line-height:1.8;color:#c4d0d5;margin:0}.roofing-pilot strong{color:var(--r-lime);white-space:nowrap;font-size:25px}
        .roofing-footnote{font-size:12px;color:#718079;line-height:1.7;margin-top:20px}.roofing-bottom{background:#091925;color:white;padding:34px 0}.roofing-bottom a{color:var(--r-lime);font-weight:700}
        @media(max-width:700px){.roofing-wrap{padding:0 20px}.roofing-top{padding:62px 0}.roofing-two,.roofing-price-grid{grid-template-columns:1fr}.roofing-pilot{display:block}.roofing-pilot strong{display:block;margin-top:20px}.roofing-section{padding:55px 0}}
      `}</style>

      <section className="roofing-top">
        <div className="roofing-wrap">
          <div className="roofing-eyebrow">Summit Leads · Roofing Growth</div>
          <h1>More roof inspections booked.<br /><em>Fewer leads left behind.</em></h1>
          <p>Human appointment setters and practical AI automation help roofing contractors respond faster, follow up consistently and turn more homeowner inquiries into scheduled inspections.</p>
          <div className="roofing-actions">
            <a className="roofing-btn" href="mailto:hello@summitleadsltd.com?subject=Roofing%20Growth%20Discovery%20Call">Book a discovery call ↗</a>
            <a className="roofing-btn secondary" href="#roofing-packages">Explore packages ↓</a>
          </div>
        </div>
      </section>

      <section className="roofing-section">
        <div className="roofing-wrap">
          <div className="roofing-eyebrow">Two capabilities · One partner</div>
          <h2 className="roofing-heading">People-powered follow-up.<br />AI-enabled response.</h2>
          <p className="roofing-lede">Choose outsourced sales support, automated lead handling, or a coordinated combination built around your existing process and CRM.</p>
          <div className="roofing-two">
            <article className="roofing-panel">
              <h3>Human Lead Generation & Appointment Setting</h3>
              <p>We work your approved lead lists and inquiries, keep the pipeline organized, and schedule roof inspections for your sales team.</p>
              <ul>{humanServices.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article className="roofing-panel">
              <h3>AI Receptionist & Roofing Automation</h3>
              <p>We configure AI and workflow systems to capture inquiries, recover missed opportunities and route qualified leads to your team.</p>
              <ul>{aiServices.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <section className="roofing-section soft" id="roofing-packages">
        <div className="roofing-wrap">
          <div className="roofing-eyebrow">Straightforward starting prices</div>
          <h2 className="roofing-heading">Support that fits your operation.</h2>
          <p className="roofing-lede">Pricing is scoped to lead volume, coverage, integrations and workflow complexity. AI systems include a separate initial implementation fee.</p>
          <div className="roofing-price-grid">
            {packages.map((item) => (
              <article className="roofing-price-card" key={item.name}>
                <h3>{item.name}</h3>
                <div className="roofing-price">{item.price}</div>
                <div className="roofing-note">{item.note}</div>
                <p>{item.detail}</p>
                <a className="roofing-btn" href={`mailto:hello@summitleadsltd.com?subject=${encodeURIComponent(`Enquiry: ${item.name}`)}`}>Discuss this package ↗</a>
              </article>
            ))}
          </div>
          <div className="roofing-pilot">
            <div><h3>Start with a 14-day paid pilot</h3><p>Test the workflow with a defined scope, agreed lead volume and appointment criteria before moving into an ongoing monthly engagement.</p></div>
            <strong>$300 · 14 days</strong>
          </div>
          <p className="roofing-footnote">Pilot is paid, not a free trial. Pilot scope and any AI implementation requirements are agreed in advance. Monthly retainers and AI setup fees are separate unless explicitly included in a written proposal. Advertising spend, telephony charges and third-party software fees are not included unless stated. Appointment outcomes depend on lead quality, homeowner availability and the contractor’s sales process; no roofing-job or revenue guarantees are implied.</p>
        </div>
      </section>

      <section className="roofing-section">
        <div className="roofing-wrap">
          <div className="roofing-eyebrow">Let’s improve your lead conversion</div>
          <h2 className="roofing-heading">Ready to book more inspections?</h2>
          <p className="roofing-lede">Tell us about your lead flow, team and CRM. We’ll recommend a practical service mix and define the pilot scope.</p>
          <div className="roofing-actions"><a className="roofing-btn" href="mailto:hello@summitleadsltd.com?subject=Roofing%20Lead%20Generation%20and%20AI%20Automation">Contact Summit Leads ↗</a><Link className="roofing-btn secondary" href="/">Back to Summit Leads home</Link></div>
        </div>
      </section>
      <footer className="roofing-bottom"><div className="roofing-wrap">© {new Date().getFullYear()} Summit Leads Ltd · <a href="https://summitleadsltd.com">summitleadsltd.com ↗</a></div></footer>
    </main>
  );
}
