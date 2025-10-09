import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";


export default function Navbar({ signOut }: any) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-brand">
  <img src={logo} alt="Eczema Travel Logo" className="navbar-logo-img" />
  <h2 className="navbar-logo-text">Eczema Travel</h2>
</div>

        <ul className="navbar-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/environment">Environment Data</Link>
          </li>
          <li>
            <Link to="/symptoms">Symptom Logs</Link>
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