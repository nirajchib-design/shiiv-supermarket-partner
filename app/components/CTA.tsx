"use client";

export default function CTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-inner">
        <div className="section-eyebrow" style={{ textAlign: "center" }}>
          Let&apos;s Work Together
        </div>
        <h2 className="cta-h2">
          Ready to Build a<br />
          <span>Stronger Private Label?</span>
        </h2>
        <p className="cta-sub">
          Talk to our team about your sourcing requirements. We&apos;ll respond within 24 hours with a tailored capability overview and initial product options.
        </p>
        <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
          <input className="cta-input" type="text" placeholder="Your Name" />
          <input className="cta-input" type="text" placeholder="Company / Chain" />
          <input className="cta-input" type="email" placeholder="Email Address" />
          <input className="cta-input" type="tel" placeholder="Phone Number" />
          <input className="cta-input full" type="text" placeholder="Category of Interest (e.g. Grocery, Health, Personal Care)" />
          <textarea className="cta-input full" rows={3} placeholder="Tell us about your private label requirements" />
          <button type="submit" className="cta-btn">
            Send Enquiry — We&apos;ll Respond Within 24 Hours
          </button>
        </form>
        <div className="cta-privacy">
          Or reach us directly at{" "}
          <a href="https://shiivimports.com.au/contact/" style={{ color: "#C9A86A" }}>
            shiivimports.com.au
          </a>{" "}
          · Confidentiality assured on all enquiries.
        </div>
      </div>
    </section>
  );
}
