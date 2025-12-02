import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark border-bottom" style={{ backgroundColor: '#000' }}>
        <div className="container">
          <Link className="navbar-brand text-white" to="/">My Portfolio</Link>
          <button className="navbar-toggler" onClick={toggle}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link text-white" to="/" onClick={toggle}>Home</Link></li>
              <li className="nav-item"><Link className="nav-link text-white" to="/about" onClick={toggle}>About</Link></li>
              <li className="nav-item"><Link className="nav-link text-white" to="/projects" onClick={toggle}>Projects</Link></li>
              <li className="nav-item"><Link className="nav-link text-white" to="/skills" onClick={toggle}>Skills</Link></li>
              <li className="nav-item"><Link className="nav-link text-white" to="/contact" onClick={toggle}>Contact</Link></li>
              <li className="nav-item"><Link className="nav-link text-white" to="/messages" onClick={toggle}>Messages</Link></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

