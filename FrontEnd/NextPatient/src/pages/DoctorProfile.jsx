/* eslint-disable no-unused-vars */
import { useLocation } from "react-router-dom";

const DoctorProfile = () => {
  const location = useLocation();
  const doctor = location.state?.doctor;
    console.log(doctor.rating);
  if (!doctor) {
    return (
      <div style={styles.page}>
        <p style={{ color: "red" }}>❌ No doctor selected.</p>
      </div>
    );
  }

  return (
    
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.name}>Dr. {doctor.name}</h2>
        <p style={styles.field}><strong>Specialization:</strong> {doctor.specialization}</p>
        <p style={styles.field}><strong>Email:</strong> {doctor.email}</p>
        <p style={styles.field}><strong>Phone:</strong> {doctor.phone}</p>
        <p style={styles.field}><strong>Experience:</strong> {doctor.experience} years</p>
        <p style={styles.field}>
          <strong>Rating:</strong>{" "}
          <span style={styles.rating}>
           
            {doctor.rating > 0 ? "⭐".repeat(Math.round(doctor.rating)) : "No Reviews"}
          </span>
        </p>
        {doctor.description && (
          <p style={styles.field}><strong>About:</strong> {doctor.description}</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f6fc",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    padding: "2rem 2.5rem",
    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
    width: "500px",
    textAlign: "left",
  },
  name: {
    color: "#0d9eff",
    fontSize: "1.8rem",
    marginBottom: "1rem",
    textAlign: "center",
  },
  field: {
    margin: "0.6rem 0",
    fontSize: "1rem",
    color: "#333",
  },
  rating: {
    color: "#ff9800",
    fontWeight: "600",
  },
};

export default DoctorProfile;
