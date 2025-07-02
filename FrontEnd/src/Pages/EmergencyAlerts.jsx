import React, { useState } from "react";

// ------------ HEADER COMPONENT ------------
const Header = () => {
  return (
    <div style={headerStyles.header}>
      <div className="header-left">
        <img
          src="/mlogo.png"
          alt="Logo"
          className="logo-img"
          draggable={false}
        />
      </div>
      <div style={headerStyles.right}>
        <input
          type="text"
          placeholder="Search hospital or district..."
          style={headerStyles.searchInput}
        />
        <button style={headerStyles.searchBtn}>Search</button>
      </div>
    </div>
  );
};

const headerStyles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#ffffff",
    color: "white",
    padding: "12px 30px",
    height: "65px",
    borderBottom: "1px solid #ddd",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  searchInput: {
    padding: "6px 10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "none",
    outline: "none",
    width: "220px",
  },
  searchBtn: {
    backgroundColor: "#0d47a1",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

// ------------ SAMPLE HOSPITAL DATA ------------
const sampleData = {
  Chengalpattu: {
    hospitals: [
      {
        name: "Government District Headquarters Hospital Chengalpattu",
        code: "HOSP010",
        location: "Chengalpattu",
      },
      {
        name: "Government Hospital Tambaram Sanatorium",
        code: "HOSP011",
        location: "Tambaram",
      },
    ],
  },
  Coimbatore: {
    hospitals: [
      {
        name: "Coimbatore Medical College Hospital",
        code: "HOSP020",
        location: "Gandhipuram",
      },
      {
        name: "Government Hospital Pollachi",
        code: "HOSP021",
        location: "Pollachi",
      },
    ],
  },
};

// ------------ ALERT STATUS HELPERS ------------
const getStatusEmoji = (desc) => {
  if (desc.toLowerCase().includes("icu")) return "🔴";
  if (desc.toLowerCase().includes("oxygen") || desc.toLowerCase().includes("supply")) return "🟠";
  if (desc.toLowerCase().includes("doctor") || desc.toLowerCase().includes("staff")) return "🟡";
  return "⚠️";
};

const getStatusText = (desc) => {
  if (desc.toLowerCase().includes("icu")) return "Critical";
  if (desc.toLowerCase().includes("oxygen") || desc.toLowerCase().includes("supply")) return "Moderate";
  if (desc.toLowerCase().includes("doctor") || desc.toLowerCase().includes("staff")) return "Warning";
  return "Normal";
};

// ------------ MAIN COMPONENT ------------
const EmergencyAlerts = () => {
  const [district, setDistrict] = useState("");
  const [hospital, setHospital] = useState("");
  const [formData, setFormData] = useState({
    department: "",
    description: "",
    date: "",
    time: "",
  });
  const [alerts, setAlerts] = useState([]);

  const handleFormChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = () => {
    if (!district || !hospital || !formData.department || !formData.description) {
      alert("Please fill in all required fields.");
      return;
    }

    const alertData = {
      district,
      hospital,
      ...formData,
    };

    setAlerts((prev) => [...prev, alertData]);
    alert("Emergency alert submitted successfully!");

    // Reset form
    setDistrict("");
    setHospital("");
    setFormData({
      department: "",
      description: "",
      date: "",
      time: "",
    });
  };

  return (
    <div>
      <Header />
      <div style={styles.container}>
        <h2 style={styles.heading}>🚨 Emergency Alert Submission</h2>

        <div style={styles.formGroup}>
          <label>Select District:</label>
          <select
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setHospital("");
            }}
            style={styles.select}
          >
            <option value="">-- Select District --</option>
            {Object.keys(sampleData).map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        {district && (
          <div style={styles.formGroup}>
            <label>Select Hospital:</label>
            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              style={styles.select}
            >
              <option value="">-- Select Hospital --</option>
              {sampleData[district].hospitals.map((h) => (
                <option key={h.code} value={h.name}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {hospital && (
          <>
            <div style={styles.formGroup}>
              <label>Department:</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleFormChange}
                placeholder="e.g., Cardiology"
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleFormChange}
                placeholder="e.g., Doctor unavailable, ICU full..."
                style={styles.textarea}
              />
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label>Date:</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label>Time:</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleFormChange}
                  style={styles.input}
                />
              </div>
            </div>

            <button style={styles.submitBtn} onClick={handleSubmit}>
              🚨 Submit Alert
            </button>
          </>
        )}

        {/* ------------ ALERTS TABLE ------------ */}
        {alerts.length > 0 && (
          <div style={{ marginTop: "40px" }}>
            <h3 style={{ color: "#2e7d32", marginBottom: "10px" }}>
              📋 Submitted Emergency Alerts
            </h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>🏥 Hospital</th>
                  <th style={styles.th}>🚨 Alert</th>
                  <th style={styles.th}>📅 Date</th>
                  <th style={styles.th}>⏰ Time</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((a, i) => (
                  <tr key={i}>
                    <td style={styles.td}>{a.hospital}</td>
                    <td style={styles.td}>{a.description}</td>
                    <td style={styles.td}>{a.date}</td>
                    <td style={styles.td}>{a.time}</td>
                    <td style={styles.td}>
                      {getStatusEmoji(a.description)}{" "}
                      <strong>{getStatusText(a.description)}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ------------ STYLES ------------
const styles = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    background: "#fff",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#c62828",
    marginBottom: "20px",
  },
  formGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
  },
  formRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
  },
  select: {
    padding: "8px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  input: {
    padding: "8px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "8px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    minHeight: "80px",
  },
  submitBtn: {
    backgroundColor: "#d32f2f",
    color: "#fff",
    padding: "10px 16px",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
    width: "100%",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  th: {
    backgroundColor: "#f5f5f5",
    padding: "10px",
    textAlign: "left",
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
};

export default EmergencyAlerts;
