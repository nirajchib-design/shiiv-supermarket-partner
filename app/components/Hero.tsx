export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-inner">
        <div>
          <div className="hero-eyebrow">Supermarket Sourcing Partnership</div>
          <h1 className="hero-h1">
            Your Private Label.<br />
            <span>Our Global Reach.</span>
          </h1>
          <p className="hero-body">
            Shiiv Imports delivers end-to-end private label sourcing for major supermarkets across Australia and New Zealand — from factory floor to shelf-ready product, ISO certified and quality guaranteed.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-gold">Start a Conversation</a>
            <a href="#capabilities" className="btn-outline">View Capabilities</a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-num">700+</div>
            <div className="stat-label">Products Available for Private Labeling</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">ISO</div>
            <div className="stat-label">9001:2015 Quality Management Certified</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">50+</div>
            <div className="stat-label">Countries in Global Sourcing Network</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">AU/NZ</div>
            <div className="stat-label">Focused — Local Team, Global Reach</div>
          </div>
        </div>
      </div>
    </div>
  );
}
