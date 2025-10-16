import { useEffect } from "react";
import { withAuthenticator } from "@aws-amplify/ui-react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Environment from "./Pages/Environment";
import Symptoms from "./Pages/Symptoms";
import Navbar from "./Components/Navbar"; 
import "./App.css";

// Main App component
function App({ signOut }: any) {
  useEffect(() => {
    const meta = document.querySelector("meta[name=viewport]");
    if (meta) {
      meta.setAttribute(
        "content",
        "width=device-width, initial-scale=1.0, maximum-scale=1.0"
      );
    } else {
      const m = document.createElement("meta");
      m.name = "viewport";
      m.content =
        "width=device-width, initial-scale=1.0, maximum-scale=1.0";
      document.head.appendChild(m);
    }
  }, []);

   // Render the app's layout and routing
  return (
    <Router>
      {/*  Use the responsive Navbar */}
      <Navbar signOut={signOut} />

      {/*  Page routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/environment" element={<Environment />} />
        <Route path="/symptoms" element={<Symptoms />} />
      </Routes>
    </Router>
  );
}

export default withAuthenticator(App);