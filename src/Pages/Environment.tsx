// Import React's useState hook to manage component state
import { useState } from "react";
// Import the function that fetches live environmental data
import { searchLiveEnvironmentData } from "../Services/LiveEnvironmentService";

// main component that displays the environment data
export default function Environment() {
   // State to store the city name entered by the user
  const [city, setCity] = useState("");
  // State to store the data returned from the API
  const [data, setData] = useState<any>(null);
  // State to store any error messages
  const [error, setError] = useState("");
  // State to show loading status while fetching data
  const [loading, setLoading] = useState(false);

 // Function that runs when the user clicks the "Search" button
  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    // Call the API to get environment data
    const result = await searchLiveEnvironmentData(city);
    // Call the API to get environment data
    setLoading(false);

    // If no data is returned, show an error
    if (!result) {
      setError("No data found or API failed.");
    } else {
      setData(result);
    }
  };

   // JSX that renders the UI
  return (
    <div
  style={{
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
  }}
>
  <div
    style={{
      maxWidth: "5000px",
      width: "90%",
      backgroundColor: "#f9fafb",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
      padding: "20px",
    }}
  >

    <div style={{ padding: "2rem", backgroundColor: "#f6f9f8", minHeight: "100vh" }}>
      <h2 style={{ color: "#0e8e8e", textAlign: "center", marginBottom: "1.5rem" }}>
        🌍 Live Environmental Data
      </h2>

      <div className="search-section" style={{ textAlign: "center", marginBottom: "2rem" }}>
        <input
          type="text"
          placeholder="Enter city (e.g. London, Paris)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "10px",
            width: "280px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        />
        <button
        className="search-button"
          onClick={handleSearch}
          style={{
            padding: "10px 20px",
            backgroundColor: "#0e8e8e",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {loading && <p style={{ textAlign: "center" }}>Fetching live data...</p>}
      {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

     {data && (
  <div
    style={{
      marginTop: "40px",
      textAlign: "left",
      background: "white",
      borderRadius: "12px",
      padding: "25px 20px",
      boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
      width: "100%",
      maxWidth: "800px",
      marginInline: "auto",
      lineHeight: "1.7",
      fontFamily: "Arial, sans-serif",
      boxSizing: "border-box",
    }}
  >
          <h3 style={{ color: "#004d40", marginBottom: "12px" }}>{data.city}</h3>

          <h4 style={{ color: "#00796b", marginBottom: "15px" }}>🌿 Environmental Factors</h4>

          <p>
            <strong>PM2.5:</strong> {data.pm2_5 ?? "N/A"} μg/m³
            <br />
            <small style={{ color: "gray" }}>
              These are tiny air pollution particles from cars and smoke. They can
              irritate sensitive skin and worsen redness.
            </small>
          </p>

          <p>
            <strong>PM10:</strong> {data.pm10 ?? "N/A"} μg/m³
            <br />
            <small style={{ color: "gray" }}>
              Larger dust or pollution particles that may trigger itching or dryness
              if the air quality is poor.
            </small>
          </p>

          <p>
            <strong>UV Index:</strong> {data.uv_index ?? "N/A"}
            <br />
            <small style={{ color: "gray" }}>
              Measures sun intensity. High UV can dry the skin and increase
              inflammation. Use sunscreen and avoid long exposure.
            </small>
          </p>

          <p>
            <strong>Air Quality Index (US):</strong> {data.aqi ?? "N/A"}
            <br />
            <small style={{ color: "gray" }}>
              General air-quality score. Lower values mean cleaner air that’s kinder
              on eczema-prone skin.
            </small>
          </p>

          <div
            style={{
              marginTop: "25px",
              background:
                data.us_aqi > 100 || data.pm2_5 > 20
                  ? "#ffebee"
                  : data.uv_index > 6
                  ? "#fff3e0"
                  : "#e8f5e9",
              padding: "15px",
              borderRadius: "10px",
              border:
                data.us_aqi > 100 || data.pm2_5 > 20
                  ? "1px solid #f44336"
                  : data.uv_index > 6
                  ? "1px solid #ff9800"
                  : "1px solid #4caf50",
            }}
          >
            <strong>💡 Skin Health Tip:</strong>{" "}
            {data.us_aqi > 100 || data.pm2_5 > 20
              ? "Air pollution is high. Try to stay indoors, keep windows closed, and apply a protective barrier cream."
              : data.uv_index > 6
              ? "The UV index is high. Use sunscreen and wear loose, breathable clothing when outside."
              : "Air and sunlight conditions are mild, a good day for your skin to recover naturally."}
          </div>
        </div>
      )}
    </div>
    </div>
    </div>
  );
}