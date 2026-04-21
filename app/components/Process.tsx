const steps = [
  { n: "1", title: "Discovery & Brief", body: "We understand your category needs, specs, volume, and timeline." },
  { n: "2", title: "Sourcing & Sampling", body: "Factory identification, sample production, and comparative evaluation." },
  { n: "3", title: "QA & Approval", body: "On-ground inspections, third-party audits, and sign-off." },
  { n: "4", title: "Label & Packaging", body: "Creative design, regulatory compliance, and pre-production approval." },
  { n: "5", title: "Logistics & Delivery", body: "Air or sea freight, customs clearance, and DC delivery." },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="inner">
        <div className="section-eyebrow">How We Work</div>
        <h2 className="section-h2 section-h2-inv">
          From Brief to Shelf<br />in Five Steps
        </h2>
        <div className="gold-rule"></div>
        <p className="section-lead section-lead-inv">
          A transparent, documented process that gives your procurement and category teams full visibility at every stage.
        </p>
        <div className="process-steps">
          {steps.map((s) => (
            <div key={s.n} className="process-step">
              <div className="process-step-num">{s.n}</div>
              <div className="process-step-title">{s.title}</div>
              <div className="process-step-body">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
