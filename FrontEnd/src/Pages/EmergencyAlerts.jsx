import React, { useState } from "react";
import emailjs from 'emailjs-com'; // <-- 1. IMPORT EMAILJS

// ------------ HEADER COMPONENT (NO CHANGES HERE) ------------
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

// ------------ SAMPLE HOSPITAL DATA (NO CHANGES HERE) ------------
const sampleData = {
  // ... (keep all your existing sampleData here)
  Ariyalur: {
    hospitals: [
      { name: "Government Hospital Ariyalur", code: "HOSP001", location: "Ariyalur" },
      { name: "District Health Center Ariyalur", code: "HOSP002", location: "Ariyalur" },
    ],
  },
  Chengalpattu: {
    hospitals: [
      { name: "Government District Headquarters Hospital Chengalpattu", code: "HOSP003", location: "Chengalpattu" },
      { name: "Government Hospital Tambaram Sanatorium", code: "HOSP004", location: "Tambaram" },
    ],
  },
  Chennai: {
    hospitals: [
      { name: "Rajiv Gandhi Government General Hospital", code: "HOSP005", location: "Chennai" },
      { name: "Stanley Medical College Hospital", code: "HOSP006", location: "Chennai" },
    ],
  },
  Coimbatore: {
    hospitals: [
      { name: "Coimbatore Medical College Hospital", code: "HOSP007", location: "Gandhipuram" },
      { name: "Government Hospital Pollachi", code: "HOSP008", location: "Pollachi" },
    ],
  },
  Cuddalore: {
    hospitals: [
      { name: "Cuddalore District Hospital", code: "HOSP009", location: "Cuddalore" },
      { name: "Government Hospital Panruti", code: "HOSP010", location: "Panruti" },
    ],
  },
  Dharmapuri: {
    hospitals: [
      { name: "Government Hospital Dharmapuri", code: "HOSP011", location: "Dharmapuri" },
      { name: "Taluk Hospital Harur", code: "HOSP012", location: "Harur" },
    ],
  },
  Dindigul: {
    hospitals: [
      { name: "Dindigul Government Hospital", code: "HOSP013", location: "Dindigul" },
      { name: "Taluk Hospital Palani", code: "HOSP014", location: "Palani" },
    ],
  },
  Erode: {
    hospitals: [
      { name: "Government Hospital Erode", code: "HOSP015", location: "Erode" },
      { name: "GH Perundurai", code: "HOSP016", location: "Perundurai" },
    ],
  },
  Kallakurichi: {
    hospitals: [
      { name: "Kallakurichi District Hospital", code: "HOSP017", location: "Kallakurichi" },
      { name: "Government Hospital Sankarapuram", code: "HOSP018", location: "Sankarapuram" },
    ],
  },
  Kancheepuram: {
    hospitals: [
      { name: "Kancheepuram GH", code: "HOSP019", location: "Kancheepuram" },
      { name: "Walajabad Taluk Hospital", code: "HOSP020", location: "Walajabad" },
    ],
  },
  Karur: {
    hospitals: [
      { name: "Karur Government Hospital", code: "HOSP021", location: "Karur" },
      { name: "Taluk Hospital Kulithalai", code: "HOSP022", location: "Kulithalai" },
    ],
  },
  Krishnagiri: {
    hospitals: [
      { name: "Government Hospital Krishnagiri", code: "HOSP023", location: "Krishnagiri" },
      { name: "Hosur Government Hospital", code: "HOSP024", location: "Hosur" },
    ],
  },
  Madurai: {
    hospitals: [
      { name: "Government Rajaji Hospital", code: "HOSP025", location: "Madurai" },
      { name: "Government Hospital Thirumangalam", code: "HOSP026", location: "Thirumangalam" },
    ],
  },
  Mayiladuthurai: {
    hospitals: [
      { name: "Mayiladuthurai GH", code: "HOSP027", location: "Mayiladuthurai" },
      { name: "Sirkazhi Government Hospital", code: "HOSP028", location: "Sirkazhi" },
    ],
  },
  Nagapattinam: {
    hospitals: [
      { name: "Nagapattinam GH", code: "HOSP029", location: "Nagapattinam" },
      { name: "Vedaranyam Taluk Hospital", code: "HOSP030", location: "Vedaranyam" },
    ],
  },
  Namakkal: {
    hospitals: [
      { name: "Namakkal GH", code: "HOSP031", location: "Namakkal" },
      { name: "Rasipuram GH", code: "HOSP032", location: "Rasipuram" },
    ],
  },
  Nilgiris: {
    hospitals: [
      { name: "Ooty GH", code: "HOSP033", location: "Ooty" },
      { name: "Coonoor Government Hospital", code: "HOSP034", location: "Coonoor" },
    ],
  },
  Perambalur: {
    hospitals: [
      { name: "Perambalur GH", code: "HOSP035", location: "Perambalur" },
      { name: "Kunnam Taluk Hospital", code: "HOSP036", location: "Kunnam" },
    ],
  },
  Pudukkottai: {
    hospitals: [
      { name: "Pudukkottai GH", code: "HOSP037", location: "Pudukkottai" },
      { name: "Alangudi Taluk Hospital", code: "HOSP038", location: "Alangudi" },
    ],
  },
  Ramanathapuram: {
    hospitals: [
      { name: "Ramanathapuram GH", code: "HOSP039", location: "Ramanathapuram" },
      { name: "Paramakudi Government Hospital", code: "HOSP040", location: "Paramakudi" },
    ],
  },
  Ranipet: {
    hospitals: [
      { name: "Ranipet GH", code: "HOSP041", location: "Ranipet" },
      { name: "Arakkonam Government Hospital", code: "HOSP042", location: "Arakkonam" },
    ],
  },
  Salem: {
    hospitals: [
      { name: "Salem GH", code: "HOSP043", location: "Salem" },
      { name: "Mettur Taluk Hospital", code: "HOSP044", location: "Mettur" },
    ],
  },
  Sivaganga: {
    hospitals: [
      { name: "Sivaganga GH", code: "HOSP045", location: "Sivaganga" },
      { name: "Karaikudi Government Hospital", code: "HOSP046", location: "Karaikudi" },
    ],
  },
  Tenkasi: {
    hospitals: [
      { name: "Tenkasi GH", code: "HOSP047", location: "Tenkasi" },
      { name: "Sankarankovil Taluk Hospital", code: "HOSP048", location: "Sankarankovil" },
    ],
  },
  Thanjavur: {
    hospitals: [
      { name: "Thanjavur Medical College Hospital", code: "HOSP049", location: "Thanjavur" },
      { name: "Papanasam GH", code: "HOSP050", location: "Papanasam" },
    ],
  },
  Theni: {
    hospitals: [
      { name: "Theni GH", code: "HOSP051", location: "Theni" },
      { name: "Bodinayakanur GH", code: "HOSP052", location: "Bodinayakanur" },
    ],
  },
  Thoothukudi: {
    hospitals: [
      { name: "Thoothukudi GH", code: "HOSP053", location: "Thoothukudi" },
      { name: "Kovilpatti GH", code: "HOSP054", location: "Kovilpatti" },
    ],
  },
  Tiruchirappalli: {
    hospitals: [
      { name: "Tiruchirappalli GH", code: "HOSP055", location: "Tiruchirappalli" },
      { name: "Musiri GH", code: "HOSP056", location: "Musiri" },
    ],
  },
  Tirunelveli: {
    hospitals: [
      { name: "Tirunelveli Medical College Hospital", code: "HOSP057", location: "Tirunelveli" },
      { name: "Ambasamudram GH", code: "HOSP058", location: "Ambasamudram" },
    ],
  },
  Tirupathur: {
    hospitals: [
      { name: "Tirupathur GH", code: "HOSP059", location: "Tirupathur" },
      { name: "Vaniyambadi GH", code: "HOSP060", location: "Vaniyambadi" },
    ],
  },
  Tiruppur: {
    hospitals: [
      { name: "Tiruppur GH", code: "HOSP061", location: "Tiruppur" },
      { name: "Avinashi GH", code: "HOSP062", location: "Avinashi" },
    ],
  },
  Tiruvallur: {
    hospitals: [
      { name: "Tiruvallur GH", code: "HOSP063", location: "Tiruvallur" },
      { name: "Ponneri GH", code: "HOSP064", location: "Ponneri" },
    ],
  },
  Tiruvannamalai: {
    hospitals: [
      { name: "Tiruvannamalai GH", code: "HOSP065", location: "Tiruvannamalai" },
      { name: "Cheyyar GH", code: "HOSP066", location: "Cheyyar" },
    ],
  },
  Tiruvarur: {
    hospitals: [
      { name: "Tiruvarur GH", code: "HOSP067", location: "Tiruvarur" },
      { name: "Mannargudi GH", code: "HOSP068", location: "Mannargudi" },
    ],
  },
  Vellore: {
    hospitals: [
      { name: "Vellore GH", code: "HOSP069", location: "Vellore" },
      { name: "Gudiyatham GH", code: "HOSP070", location: "Gudiyatham" },
    ],
  },
  Viluppuram: {
    hospitals: [
      { name: "Viluppuram GH", code: "HOSP071", location: "Viluppuram" },
      { name: "Tindivanam GH", code: "HOSP072", location: "Tindivanam" },
    ],
  },
  Virudhunagar: {
    hospitals: [
      { name: "Virudhunagar GH", code: "HOSP073", location: "Virudhunagar" },
      { name: "Sivakasi GH", code: "HOSP074", location: "Sivakasi" },
    ],
  },
};

// ------------ ALERT STATUS HELPERS (NO CHANGES HERE) ------------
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

// ------------ MAIN COMPONENT (UPDATED) ------------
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
  const [isSubmitting, setIsSubmitting] = useState(false); // <-- NEW: Loading state

  const handleFormChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // <-- NEW: Function to send the email
  const sendEmail = (alertData) => {
    // --- REPLACE WITH YOUR ACTUAL EMAILJS CREDENTIALS ---
    const serviceID = 'service_cxnjxlv'; // <-- PASTE YOUR SERVICE ID HERE
    const templateID = 'template_zxdjo0j'; // <-- PASTE YOUR TEMPLATE ID HERE
    const userID = 'utrw lgoi zlvp sidg'; // <-- PASTE YOUR PUBLIC KEY HERE

    // Prepare the data for the email template
    const templateParams = {
      hospital_name: alertData.hospital,
      district_name: alertData.district,
      department: alertData.department,
      description: alertData.description,
      date: alertData.date,
      time: alertData.time,
      status: getStatusText(alertData.description),
      status_emoji: getStatusEmoji(alertData.description)
    };

    // Send the email using EmailJS
    emailjs.send(serviceID, templateID, templateParams, userID)
      .then((response) => {
        console.log('Email successfully sent!', response.status, response.text);
      })
      .catch((error) => {
        console.error('Failed to send email...', error);
      });
  };

  const handleSubmit = () => {
    if (!district || !hospital || !formData.department || !formData.description) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true); // <-- NEW: Set loading to true

    const alertData = {
      district,
      hospital,
      ...formData,
    };

    // Add the alert to the state
    setAlerts((prev) => [...prev, alertData]);
    
    // Send the email notification
    sendEmail(alertData);

    // Show a success message to the user
    alert("Emergency alert submitted successfully!");

    // Reset the form
    setDistrict("");
    setHospital("");
    setFormData({
      department: "",
      description: "",
      date: "",
      time: "",
    });

    // Re-enable the button after a short delay
    setTimeout(() => {
        setIsSubmitting(false);
    }, 1500);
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

        <div style={styles.formGroup}>
          <label>Select Hospital:</label>
          <select
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
            style={styles.select}
            disabled={!district} // Disable if no district is selected
          >
            <option value="">-- Select Hospital --</option>
            {district &&
              sampleData[district]?.hospitals.map((h) => (
                <option key={h.code} value={h.name}>
                  {h.name}
                </option>
              ))}
          </select>
        </div>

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

        <button 
          style={isSubmitting ? { ...styles.submitBtn, ...styles.disabledBtn } : styles.submitBtn} 
          onClick={handleSubmit}
          disabled={isSubmitting} // <-- NEW: Disable button while submitting
        >
          {isSubmitting ? "⏳ Sending..." : "🚨 Submit Alert"}
        </button>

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

// ------------ STYLES (ADD A DISABLED BUTTON STYLE) ------------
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
  disabledBtn: { // <-- NEW: Style for the disabled state
    backgroundColor: "#9e9e9e",
    cursor: "not-allowed",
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