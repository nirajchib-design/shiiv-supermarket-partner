const items = [
  {
    num: "01",
    title: "Global Sourcing",
    body: "Access to verified factories and manufacturers worldwide. We source virtually any product from any market, with on-site factory visits and rigorous supplier vetting as standard.",
  },
  {
    num: "02",
    title: "Quality Assurance",
    body: "ISO 9001:2015 certified quality management systems. Every product goes through multi-stage QA — at source, during production, pre-shipment, and on arrival.",
  },
  {
    num: "03",
    title: "Private Labeling",
    body: "End-to-end private label service — product development, specification, branding, label design, and packaging. Your brand, our expertise.",
  },
  {
    num: "04",
    title: "Creative Design",
    body: "In-house creative team delivering shelf-ready packaging and label designs. High-impact visuals that comply with Australian and NZ regulatory requirements.",
  },
  {
    num: "05",
    title: "Logistics & Freight",
    body: "Competitive air and sea freight solutions with end-to-end tracking. We handle customs, documentation, and last-mile delivery to your distribution centres.",
  },
  {
    num: "06",
    title: "Risk Mitigation",
    body: "Third-party audits, supplier redundancy, and documented processes ensure continuity of supply. Your procurement team gets confidence, not surprises.",
  },
];

export default function Capabilities() {
  return (
    <section className="capabilities" id="capabilities">
      <div className="inner">
        <div className="section-eyebrow">Our Capabilities</div>
        <h2 className="section-h2 section-h2-inv">
          What We Bring<br />to Your Business
        </h2>
        <div className="gold-rule"></div>
        <p className="section-lead section-lead-inv">
          A fully integrated private label partner — not just a supplier. We manage the complete value chain so your products arrive on time, on spec, and on brand.
        </p>
        <div className="cap-grid">
          {items.map((it) => (
            <div key={it.num} className="cap-card">
              <div className="cap-num">{it.num}</div>
              <div className="cap-title">{it.title}</div>
              <div className="cap-body">{it.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
