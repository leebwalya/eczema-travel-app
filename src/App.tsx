import { withAuthenticator } from "@aws-amplify/ui-react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Environment from "./Pages/Environment";
import Symptoms from "./Pages/Symptoms";
import logo from "./assets/logo.png"; 

function App({ signOut }: any) {
  return (
    <Router>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#e0f7fa",
          padding: "10px 30px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        {/* Left side - logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src={logo}
            alt="Eczplore logo"
            style={{
              height: "55px",
              width: "auto",
              borderRadius: "8px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Middle links */}
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={linkStyle}>
            Home
          </Link>
          <Link to="/environment" style={linkStyle}>
            Environment Data
          </Link>
          <Link to="/symptoms" style={linkStyle}>
            Symptom Logs
          </Link>
        </div>

        {/* Right side - sign out */}
        <button
          onClick={signOut}
          style={{
            backgroundColor: "#00796b",
            color: "#fff",
            border: "none",
            padding: "8px 15px",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#004d40")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#00796b")}
        >
          Sign Out
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/environment" element={<Environment />} />
        <Route path="/symptoms" element={<Symptoms />} />
      </Routes>
    </Router>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#00796b",
  fontWeight: "bold",
  fontSize: "16px",
};

export default withAuthenticator(App);