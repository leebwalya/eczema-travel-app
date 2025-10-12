import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "../App.css";

export default function Navbar({ signOut }: any) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-brand">
        <img src={logo} alt="App Logo" className="navbar-logo-img" />
      </div>

      {/* Hamburger (mobile only) */}
      <button
        className="hamburger"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Navigation links (desktop + mobile dropdown) */}
      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/">Home</Link>
        <Link to="/environment">Environment Data</Link>
        <Link to="/symptoms">Symptom Logs</Link>

        {/* Sign out link for mobile only */}
        <a
          href="#"
          className="mobile-signout"
          onClick={(e) => {
            e.preventDefault();
            signOut();
          }}
        >
          Sign Out
        </a>
      </div>

      {/* Desktop sign-out button */}
      <button className="sign-out-btn desktop-only" onClick={signOut}>
        Sign Out
      </button>
    </nav>
  );
}