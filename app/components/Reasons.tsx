const reasons = [
  {
    title: "Single Point of Contact",
    body: "One dedicated account manager. No supplier fragmentation, no miscommunication, no dropped balls. Your categories are managed by people who know your business.",
    tag: "Operational Simplicity",
  },
  {
    title: "Proven Quality Framework",
    body: "ISO 9001:2015 certification means our quality processes are externally audited and independently verified — not just self-reported. You get the documentation to back it up.",
    tag: "Risk Managed",
  },
  {
    title: "Competitive Landed Cost",
    body: "Direct factory relationships and optimised freight solutions deliver competitive landed cost — without compromising on quality. Better margins, better shelf price, better sell-through.",
    tag: "Commercial Impact",
  },
  {
    title: "Full Confidentiality",
    body: "Your private label strategy, supplier relationships, and pricing remain strictly confidential. Legally backed NDAs and airtight data handling — your competitive advantage stays yours.",
    tag: "Protected IP",
  },
  {
    title: "Scalable Partnership",
    body: "Whether you need 250 units for a trial or 250,000 for a national range rollout — our factory network scales with you. We grow as your private label programme grows.",
    tag: "Long-Term Partner",
  },
  {
    title: "AU/NZ Regulatory Expertise",
    body: "Products arrive shelf-ready and compliant with Australian and New Zealand labeling, safety, and import regulations. No surprises at the border or after ranging.",
    tag: "Compliance Ready",
  },
];

export default function Reasons() {
  return (
    <section className="reasons" id="why">
      <div className="inner">
        <div className="section-eyebrow">Why Major Retailers Choose Shiiv</div>
        <h2 className="section-h2">
          The Reasons Supermarkets<br />Trust Us
        </h2>
        <div className="gold-rule"></div>
        <div className="reasons-grid">
          {reasons.map((r) => (
            <div key={r.title} className="reason">
              <div className="reason-title">{r.title}</div>
              <div className="reason-body">{r.body}</div>
              <span className="reason-tag">{r.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
