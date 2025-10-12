import  { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar({ signOut }: any) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-brand">
          <img src={logo} alt="Eczema Travel Logo" className="navbar-logo-img" />
          <h2 className="navbar-logo-text">Eczema Travel</h2>
        </div>

        {/* Hamburger toggle button */}
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        {/* Navigation links */}
        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/environment" onClick={() => setMenuOpen(false)}>
              Environment Data
            </Link>
          </li>
          <li>
            <Link to="/symptoms" onClick={() => setMenuOpen(false)}>
              Symptom Logs
            </Link>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <button className="signout-btn" onClick={signOut}>
          Sign Out
        </button>
      </div>
    </nav>
  );
}