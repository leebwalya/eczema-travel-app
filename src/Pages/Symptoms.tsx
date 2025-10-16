// Import React hooks and types
import React, { useEffect, useState } from "react";
import SymptomService from "../Services/SymptomService";
import type { Symptom } from "../Types/Symptom";

// Main component for tracking symptoms
export default function Symptoms() {
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
   // State to manage the form inputs
  const [form, setForm] = useState({
    SymptomDate: "",
    Itch: "",
    Redness: "",
    Pain: "",
    BodyPart: "",
    Notes: "",
  });

  // Fetch symptoms when the component first loads
  useEffect(() => {
    fetchSymptoms();
  }, []);

   // Function to get symptom data from the server
  async function fetchSymptoms() {
    try {
      const data = await SymptomService.getSymptoms();
      setSymptoms(data);
    } catch (err) {
      console.error("Error fetching symptoms", err);
    }
  }

  // Function to add a new symptom entry
  async function addSymptom() {
    if (!form.SymptomDate || !form.Itch || !form.Redness) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      await SymptomService.addSymptom(form);
      setForm({
        SymptomDate: "",
        Itch: "",
        Redness: "",
        Pain: "",
        BodyPart: "",
        Notes: "",
      });
      fetchSymptoms();
    } catch {
      alert("Error adding symptom");
    }
  }

  // Function to delete a symptom entry
  async function deleteSymptom(id: string) {
  const confirmDelete = window.confirm("Are you sure you want to delete this entry?");
  if (!confirmDelete) return;

  try {
    await SymptomService.deleteSymptom(id);
    fetchSymptoms(); // Refresh list after deleting
  } catch (err) {
    console.error("Error deleting symptom:", err);
    alert("Error deleting symptom");
  }
}

// JSX to render the UI
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🩺 Symptom Tracker</h2>

      <div style={styles.card}>
        <div style={styles.form}>
          <input
            style={styles.input}
            type="date"
            value={form.SymptomDate}
            onChange={(e) =>
              setForm({ ...form, SymptomDate: e.target.value })
            }
          />

          <div style={styles.scaleGroup}>
            <label>Itch (1-5)</label>
            <div style={styles.buttonRow}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  style={{
                    ...styles.scaleButton,
                    backgroundColor:
                      form.Itch === n.toString() ? "#0d9488" : "#e2e8f0",
                    color:
                      form.Itch === n.toString() ? "#fff" : "#334155",
                  }}
                  onClick={() => setForm({ ...form, Itch: n.toString() })}
                >
                  {n}
                </button>
              ))}
          </div>

          <div style={styles.scaleGroup}>
            <label>Pain (1-5)</label>
            <div style={styles.buttonRow}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  style={{
                    ...styles.scaleButton,
                    backgroundColor:
                      form.Pain === n.toString() ? "#0d9488" : "#e2e8f0",
                    color:
                      form.Pain === n.toString() ? "#fff" : "#334155",
                  }}
                  onClick={() => setForm({ ...form, Pain: n.toString() })}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <select
            style={styles.input}
            value={form.Redness}
            onChange={(e) => setForm({ ...form, Redness: e.target.value })}
          >
            <option value="">Select redness level</option>
            <option value="Light Red">Light Red</option>
            <option value="Moderate Red">Moderate Red</option>
            <option value="Severe Red">Severe Red</option>
          </select>

          <input
            style={styles.input}
            placeholder="Body Part Affected (e.g. arms, face)"
            value={form.BodyPart}
            onChange={(e) => setForm({ ...form, BodyPart: e.target.value })}
          />

          <textarea
            style={styles.textarea}
            placeholder="Additional Notes"
            value={form.Notes}
            onChange={(e) => setForm({ ...form, Notes: e.target.value })}
          />

          <button style={styles.submitButton} onClick={addSymptom}>
            + Add Entry
          </button>
        </div>
      </div>

      <div style={styles.logContainer}>
        <h3 style={styles.subHeading}>📊 Recent Entries</h3>
       {symptoms.length === 0 ? (
  <p style={{ color: "#6b7280", textAlign: "center" }}>No symptom logs yet.</p>
) : (
  <div style={styles.cardGrid}>
    {symptoms
      .slice()
      .reverse()
      .map((s, index) => {

        let rednessColor = "#ccfbf1";
        let rednessText = "#0f766e";

        if (s.Redness?.toLowerCase().includes("moderate")) {
          rednessColor = "#fef9c3";
          rednessText = "#92400e";
        } else if (s.Redness?.toLowerCase().includes("severe")) {
          rednessColor = "#fee2e2";
          rednessText = "#991b1b";
        }

return (
  <div key={index} style={styles.logCard}>
    <div style={styles.logHeader}>
      <span style={styles.date}>{s.SymptomDate}</span>
      <button
        style={styles.deleteButton}
        onClick={() => s.id && deleteSymptom(s.id)}
        title="Delete entry"
      >
        ✕
      </button>
    </div>

    <div style={styles.badgeRow}>
      <span style={{ ...styles.badge, backgroundColor: "#d1fae5", color: "#065f46" }}>
        Itch: {s.Itch || "–"}/5
      </span>
      <span style={{ ...styles.badge, backgroundColor: "#fde68a", color: "#92400e" }}>
        Pain: {s.Pain || "–"}/5
      </span>
      <span
        style={{
          ...styles.badge,
          backgroundColor: rednessColor,
          color: rednessText,
        }}
      >
        {s.Redness || "N/A"}
      </span>
    </div>

    <div style={styles.logContent}>
      <p>
        <strong>Body Part:</strong> {s.BodyPart || "—"}
      </p>
      {s.Notes && (
        <p style={styles.notes}>
          <strong>Notes:</strong> {s.Notes}
        </p>
      )}
    </div>
  </div>
);
      })}
  </div>
)}
</div>
    </div>
  </div>
);
}

//  Styling
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "2rem",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
  },
  heading: {
    color: "#0f766e",
    fontSize: "2rem",
    textAlign: "center",
    marginBottom: "1.5rem",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginBottom: "2rem",
  },
  form: {
    display: "grid",
    gap: "1rem",
  },
  input: {
    padding: "0.7rem",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
  },
  textarea: {
    padding: "0.8rem",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    minHeight: "80px",
  },
  submitButton: {
    backgroundColor: "#0d9488",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.8rem",
    cursor: "pointer",
    fontWeight: "bold",
  },
  scaleGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  buttonRow: {
    display: "flex",
    gap: "0.5rem",
  },
  scaleButton: {
    flex: 1,
    padding: "0.5rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
  logContainer: {
    backgroundColor: "#ffffff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  subHeading: {
    color: "#115e59",
    fontSize: "1.3rem",
    marginBottom: "1rem",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  badgeRow: {
    display: "flex",
    gap: "0.5rem",
    flexWrap: "wrap",
    marginBottom: "0.8rem",
  },
  badge: {
    padding: "0.3rem 0.7rem",
    borderRadius: "20px",
    fontWeight: "500",
    fontSize: "0.9rem",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  logCard: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "1.2rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  logHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.6rem",
  },
  date: {
    fontWeight: "bold",
    color: "#115e59",
    fontSize: "1rem",
  },
  deleteButton: {
    backgroundColor: "transparent",
    border: "none",
    color: "#dc2626",
    fontSize: "1.1rem",
    cursor: "pointer",
    fontWeight: "bold",
    lineHeight: "1",
    transition: "color 0.2s ease",
  },
};