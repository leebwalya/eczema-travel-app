//import React from "react";

export default function Home() {
  return (
    <div className="page-container">
      <h2>🏠 Welcome to Eczema Travel Planner</h2>
      <p>
        Track your eczema symptoms and monitor environmental conditions in
        different cities before you travel. This app helps users identify how
        factors like air quality, water hardness, and pollen count might affect
        their skin.
      </p>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: "1",
            backgroundColor: "#e0f2f1",
            borderRadius: "10px",
            padding: "20px",
            minWidth: "260px",
          }}
        >
          <h3>🌍 Check Environments</h3>
          <p>Search and view environmental data by city or location.</p>
        </div>

        <div
          style={{
            flex: "1",
            backgroundColor: "#e0f2f1",
            borderRadius: "10px",
            padding: "20px",
            minWidth: "260px",
          }}
        >
          <h3>📊 Log Symptoms</h3>
          <p>Record and monitor your daily eczema symptoms easily.</p>
        </div>
      </div>
    </div>
  );
}