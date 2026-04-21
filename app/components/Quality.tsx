const steps = [
  {
    num: "01",
    title: "Quality at Source",
    body: "On-site factory visits and evaluations before a single unit is manufactured. We only work with factories that meet our — and your — standards.",
  },
  {
    num: "02",
    title: "On-Ground QC",
    body: "Dedicated quality control team conducts thorough factory floor inspections during production — not just before or after.",
  },
  {
    num: "03",
    title: "Third-Party Audits",
    body: "Independent professional audit agencies engaged for factory certification checks. An extra layer of assurance beyond our own team.",
  },
  {
    num: "04",
    title: "Logistics Quality",
    body: "Product integrity maintained through packaging, loading, transit, and delivery. Temperature, humidity, and handling controls applied where required.",
  },
];

export default function Quality() {
  return (
    <section className="quality" id="quality">
      <div className="inner">
        <div className="section-eyebrow">Quality Assurance System</div>
        <h2 className="section-h2">
          Where Quality Isn&apos;t<br />Just Assured — It&apos;s Guaranteed
        </h2>
        <div className="gold-rule"></div>
        <p className="section-lead">
          Supermarkets cannot afford quality failures. Our multi-layer QA system protects your brand reputation at every stage of the supply chain.
        </p>
        <div className="qual-grid">
          {steps.map((s) => (
            <div key={s.num} className="qual-step">
              <div className="qual-step-num">{s.num}</div>
              <div>
                <div className="qual-step-title">{s.title}</div>
                <div className="qual-step-body">{s.body}</div>
              </div>
            </div>
          ))}
          <div className="iso-badge">
            <div className="iso-badge-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
            </div>
            <div>
              <div className="iso-badge-title">ISO 9001:2015 Certified</div>
              <div className="iso-badge-sub">
                Shiiv Imports holds ISO 9001:2015 certification — the internationally recognised standard for quality management systems. This means our processes, documentation, and continuous improvement practices meet the rigorous requirements demanded by major retailers and regulators.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
