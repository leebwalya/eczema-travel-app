// Import the Link component to navigate between pages without reloading
import { Link } from "react-router-dom";

// main Home component
export default function Home() {
  // Get the username from local storage, or use "Explorer" if not found
  const username = localStorage.getItem("username") || "Explorer";

    // Return the JSX that renders the homepage
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
        fontFamily: "Inter, sans-serif",
      }}
    >
       {/* Greeting Header */}
      <h1
        style={{
          color: "#00796b",
          marginBottom: "10px",
          fontSize: "2rem",
          textAlign: "center",
        }}
      >
        👋 Welcome back, {username}!
      </h1>
      <p
        style={{
          color: "#333",
          textAlign: "center",
          maxWidth: "600px",
          lineHeight: "1.6",
          marginBottom: "40px",
        }}
      >
        Your personal eczema-friendly travel assistant.{" "}
        <strong>Eczplore</strong> helps you track symptoms, check live
        environmental data, and find the best places for your skin health.
      </p>

      {/* Feature Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        {/* Card 1 Environment Checker */}
        <div
          style={{
            background: "#e0f7fa",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <h3 style={{ color: "#004d40", marginBottom: "10px" }}>
            🌍 Check Environments
          </h3>
          <p style={{ color: "#333", fontSize: "15px", marginBottom: "15px" }}>
            View live air quality, UV and humidity in any city. See how local
            factors may affect your eczema before you travel.
          </p>
          <Link
            to="/environment"
            style={{
              background: "#00796b",
              color: "white",
              textDecoration: "none",
              padding: "10px 18px",
              borderRadius: "6px",
              fontWeight: 600,
            }}
          >
            Explore Now
          </Link>
        </div>

        {/* Card 2: Symptom Logger */}
        <div
          style={{
            background: "#f1f8e9",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <h3 style={{ color: "#33691e", marginBottom: "10px" }}>
            🩺 Log Symptoms
          </h3>
          <p style={{ color: "#333", fontSize: "15px", marginBottom: "15px" }}>
            Record flare-ups, triggers, and improvements daily. Keep track of
            your skin’s progress and share insights with your dermatologist.
          </p>
          <Link
            to="/symptoms"
            style={{
              background: "#689f38",
              color: "white",
              textDecoration: "none",
              padding: "10px 18px",
              borderRadius: "6px",
              fontWeight: 600,
            }}
          >
            Log Now
          </Link>
        </div>

        {/* Card 3: Tips Section (Coming Soon) */}
        <div
          style={{
            background: "#fff8e1",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <h3 style={{ color: "#f57f17", marginBottom: "10px" }}>💡 Tips</h3>
          <p style={{ color: "#333", fontSize: "15px", marginBottom: "15px" }}>
            Get personalised skincare and travel suggestions to keep your eczema
            calm in different climates and seasons.
          </p>
          <button
            style={{
              background: "#fbc02d",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
}