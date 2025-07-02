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
    borderBottom: "1px solid #ddd"
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  searchInput: {
    padding: "6px 10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "none",
    outline: "none",
    width: "220px"
  },
  searchBtn: {
    backgroundColor: "#0d47a1",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

// ------------ DISTRICT LIST ------------
const tnDistricts = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri",
  "Dindigul", "Erode", "Kallakurichi", "Kancheepuram", "Karur", "Krishnagiri",
  "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris",
  "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem",
  "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi",
  "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur",
  "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"
];

// ------------ MAIN COMPONENT ------------
const DoctorNurseAvailability = () => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [districtData, setDistrictData] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", date: "", availability: "" });

  const openForm = (person) => {
    setFormData({
      name: person.name,
      date: new Date().toISOString().split("T")[0],
      availability: person.availability
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${formData.name}'s status updated to ${formData.availability}`);
    setShowForm(false);
  };

  const fetchDistrictData = (district) => {
    setSelectedDistrict(district);
    fetch(`http://127.0.0.1:8000/api/district/${district}/`)
      .then((res) => res.json())
      .then((data) => setDistrictData(data))
      .catch((err) => console.error("Error loading data:", err));
  };

  return (
    <>
      <Header />
      <div style={styles.wrapper}>
        <div style={styles.container}>

          {/* DISTRICT TABLE */}
          {!selectedDistrict && (
            <table style={styles.table}>
              <thead>
                <tr style={styles.headerRow}>
                  <th style={styles.cell}>S.NO</th>
                  <th style={styles.cell}>District</th>
                  <th style={styles.cell}>Code</th>
                  <th style={styles.cell}>Hospitals</th>
                  <th style={styles.cell}>Action</th>
                </tr>
              </thead>
              <tbody>
                {tnDistricts.map((district, i) => {
                  const hospCount =
                    districtData?.name === district
                      ? districtData?.hospitals?.length || 0
                      : 0;
                  const code = district.slice(0, 2).toUpperCase();
                  return (
                    <tr key={district}>
                      <td style={styles.cell}>{i + 1}</td>
                      <td style={styles.cell}>{district}</td>
                      <td style={styles.cell}>{code}</td>
                      <td style={styles.cell}>{hospCount}</td>
                      <td style={styles.cell}>
                        <button
                          style={styles.btn}
                          onClick={() => fetchDistrictData(district)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* HOSPITALS TABLE */}
          {selectedDistrict && !selectedHospital && (
            <>
              <button onClick={() => setSelectedDistrict(null)} style={styles.backBtn}>← Back to Districts</button>
              <h2 style={styles.subtitle}>{selectedDistrict} – Hospitals</h2>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.headerRow}>
                    <th style={styles.cell}>S.NO</th>
                    <th style={styles.cell}>Hospital</th>
                    <th style={styles.cell}>Location</th>
                    <th style={styles.cell}>Doctors</th>
                    <th style={styles.cell}>Nurses</th>
                    <th style={styles.cell}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(districtData?.hospitals || []).map((hosp, i) => (
                    <tr key={i}>
                      <td style={styles.cell}>{i + 1}</td>
                      <td style={styles.cell}>{hosp.name}</td>
                      <td style={styles.cell}>{hosp.location}</td>
                      <td style={styles.cell}>{hosp.doctors?.length || 0}</td>
                      <td style={styles.cell}>{hosp.nurses?.length || 0}</td>
                      <td style={styles.cell}>
                        <button style={styles.btn} onClick={() => setSelectedHospital(hosp)}>Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* STAFF TABLE */}
          {selectedHospital && (
            <>
              <button onClick={() => setSelectedHospital(null)} style={styles.backBtn}>← Back to Hospitals</button>
              <h2 style={styles.subtitle}>{selectedHospital.name} – Staff List</h2>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.headerRow}>
                    <th style={styles.cell}>S.NO</th>
                    <th style={styles.cell}>Name</th>
                    <th style={styles.cell}>Role</th>
                    <th style={styles.cell}>Ward / Specialization</th>
                    <th style={styles.cell}>Shift</th>
                    <th style={styles.cell}>Status</th>
                    <th style={styles.cell}>Experience</th>
                    <th style={styles.cell}>Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {[...(selectedHospital.doctors || []).map((d, i) => ({ ...d, role: "Doctor", key: `doc-${i}`, specialization: d.specialization })),
                  ...(selectedHospital.nurses || []).map((n, i) => ({ ...n, role: "Nurse", key: `nurse-${i}`, specialization: n.ward }))].map((person, idx) => (
                    <tr key={person.key}>
                      <td style={styles.cell}>{idx + 1}</td>
                      <td style={styles.cell}>{person.name}</td>
                      <td style={styles.cell}>{person.role}</td>
                      <td style={styles.cell}>{person.specialization}</td>
                      <td style={styles.cell}>{person.shift}</td>
                      <td style={styles.cell}>
                        <button
                          style={{
                            ...styles.statusBtn,
                            backgroundColor:
                              person.availability === "Present" ? "#4caf50" :
                                person.availability === "On Leave" ? "#f44336" :
                                  person.availability === "On Duty" ? "#ff9800" : "#9e9e9e"
                          }}
                          onClick={() => openForm(person)}
                        >
                          {person.availability}
                        </button>
                      </td>
                      <td style={styles.cell}>{person.experience}</td>
                      <td style={styles.cell}>{person.contact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* STATUS FORM */}
          {showForm && (
            <div style={styles.overlay}>
              <div style={styles.modal}>
                <h3 style={{ textAlign: "center" }}>Update Status</h3>
                <form onSubmit={handleSubmit}>
                  <label>Name</label>
                  <input value={formData.name} readOnly style={styles.input} />
                  <label>Date</label>
                  <input value={formData.date} readOnly style={styles.input} />
                  <label>Status</label>
                  <select
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    style={styles.input}
                  >
                    <option>Present</option>
                    <option>On Leave</option>
                    <option>On Duty</option>
                  </select>
                  <div style={{ marginTop: 10, textAlign: "center" }}>
                    <button type="submit" style={styles.btn}>Update</button>{" "}
                    <button onClick={() => setShowForm(false)} style={styles.backBtn}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ------------ STYLES ------------
const styles = {
  wrapper: {
    padding: "20px 5vw",
    backgroundColor: "#ffffff",
    minHeight: "100vh"
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto"
  },
  subtitle: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "500",
    color: "#333",
    marginBottom: 12
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
    borderRadius: 6,
    marginTop: 10
  },
  headerRow: {
    backgroundColor: "#e3f2fd",
    borderBottom: "2px solid #bbb"
  },
  cell: {
    padding: "10px",
    border: "1px solid #ccc",
    fontSize: "14px",
    textAlign: "left"
  },
  btn: {
    padding: "6px 12px",
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
    fontSize: "14px"
  },
  backBtn: {
    marginTop: 10,
    padding: "6px 12px",
    backgroundColor: "#757575",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
    fontSize: "14px"
  },
  statusBtn: {
    padding: "6px 10px",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "13px"
  },
  overlay: {
    position: "fixed",
    top: 0, left: 0,
    width: "100%", height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    width: 300,
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: 10,
    border: "1px solid #ccc",
    borderRadius: 4,
    fontSize: "14px"
  }
};

export default DoctorNurseAvailability;