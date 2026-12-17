
import { Aperture, Images } from "lucide-react";
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">
          <Aperture size={21} strokeWidth={1.8} />
        </div>

        <div className="brand-text">
          <span className="brand-name">Diffusion Studio</span>
          <span className="brand-caption">AI IMAGE GENERATION</span>
        </div>
      </div>

      <nav className="navbar-links">
        <a href="#studio" className="nav-link active">
          Studio
        </a>

        <a href="#gallery" className="nav-link">
          <Images size={16} />
          Gallery
        </a>
      </nav>

      <div className="navbar-status">
        <span className="status-dot"></span>
        <span>Local workspace</span>
      </div>
    </header>
  );
}

export default Navbar;
