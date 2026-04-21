export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">
        <img src="/logo.png" alt="Shiiv Imports" />
      </div>
      <ul className="nav-links">
        <li><a href="#capabilities">Capabilities</a></li>
        <li><a href="#quality">Quality</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#process">Process</a></li>
        <li><a href="#why">Why Us</a></li>
      </ul>
      <a href="#contact" className="nav-cta">Partner With Us</a>
    </nav>
  );
}
