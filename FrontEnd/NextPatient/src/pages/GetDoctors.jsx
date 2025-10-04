/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import axios from "axios";
import img1 from "../assets/no_doc.webp"; // make sure path is correct
import { Link } from "react-router-dom";
const GetDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:3000/patients/doctors");
        setDoctors(res.data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Our Doctors</h2>

      {doctors.length > 0 ? (
        <div style={styles.grid}>
          {doctors.map((doctor) => (
            
            <div key={doctor._id} style={styles.card}>

              <h3 style={styles.name}>{doctor.name}</h3>
              <p style={styles.field}><strong>Specialization:</strong> {doctor.specialization}</p>
              <p style={styles.field}><strong>Email:</strong> {doctor.email}</p>
              <p style={styles.field}><strong>Phone:</strong> {doctor.phone}</p>
              <p style={styles.field}><strong>Experience:</strong> {doctor.experience}</p>
              <p style={styles.field}>
                <strong>Rating:</strong>{" "}
                <span style={styles.rating}>
                  {doctor.rating > 0 
      ? "⭐".repeat(Math.round(doctor.rating)) 
      : "No Reviews"}
                </span>
              </p>
              <div style={styles.submit_button}>
  <div>
    <Link to={'/doctor-profile'} state={{doctor}}>
      <button style={{ ...styles.button, ...styles.viewButton }}>
      View Profile
    </button>
    </Link>
  </div>
  <div>
    <Link to={`/available-slots/${doctor._id}`}>
        <button style={{ ...styles.button, ...styles.bookButton }}>Book a slot</button>
    </Link>
  </div>
</div>

            </div>
          ))}
        </div>
      ) : (
        <div style={styles.emptyState}>
          <img src={img1} alt="No doctors" style={styles.emptyImg} />
          <h3 style={styles.emptyTitle}>No Doctors Available</h3>
          <p style={styles.emptyText}>
            We’re sorry, but there are no doctors available at the moment.  
            Please check back later or contact support for assistance.
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
  submit_button: {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "1rem",
  gap: "10px",
},

button: {
  padding: "0.6rem 1.2rem",
  borderRadius: "8px",
  fontSize: "0.9rem",
  fontWeight: "600",
  border: "none",
  cursor: "pointer",
  transition: "all 0.3s ease",
},

viewButton: {
  backgroundColor: "#f5f5f5",
  color: "#0d9eff",
  border: "2px solid #0d9eff",
},
bookButton: {
  backgroundColor: "#0d9eff",
  color: "#fff",
},

// Add hover effect
buttonHover: {
  transform: "scale(1.05)",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
},

  container: {
    padding: "3rem 2rem",
    background: "linear-gradient(135deg, #e6f3ff, #ffffff)",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  
  heading: {
    textAlign: "center",
    marginBottom: "2rem",
    color: "#0d9eff",
    fontSize: "2rem",
    fontWeight: "700",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease",
  },
  name: {
    margin: "0 0 0.5rem 0",
    color: "#0d9eff",
    fontSize: "1.3rem",
    fontWeight: "700",
  },
  field: {
    margin: "0.3rem 0",
    fontSize: "0.95rem",
    color: "#333",
  },
  rating: {
    color: "#ff9800",
    fontWeight: "600",
  },
  emptyState: {
    textAlign: "center",
    marginTop: "3rem",
  },
  emptyImg: {
    width: "250px",
    maxWidth: "100%",
    marginBottom: "1.5rem",
  },
  emptyTitle: {
    color: "#0d9eff",
    fontSize: "1.5rem",
    fontWeight: "700",
    marginBottom: "0.5rem",
  },
  emptyText: {
    color: "#555",
    fontSize: "1rem",
    maxWidth: "500px",
    margin: "0 auto",
  },
};

export default GetDoctors;
