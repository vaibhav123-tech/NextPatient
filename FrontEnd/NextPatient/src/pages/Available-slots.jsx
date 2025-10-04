/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import img2 from "../assets/img2.png";

const AvailableSlots = () => {
  const { doctorId } = useParams();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const result = await axios.get(`http://localhost:3000/patients/doctors/${doctorId}/slots`);
        setSlots(result.data);
      } catch (error) {
        console.error("Error fetching slots:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSlots();
  }, [doctorId]);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Loading available slots...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {slots.length > 0 ? (
        <div style={styles.grid}>
          {slots.map((slot) => {
            // Create valid Date objects from the timestamps
            const startTime = new Date(slot.startTime);
            const endTime = new Date(slot.endTime);

            return (
              <div key={slot._id} style={styles.card}>
                <div>
                  <h3 style={styles.slotTime}>
                    {/* THIS IS THE CORRECT WAY TO FORMAT TIMESTAMPS */}
                    {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })} - {endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                  </h3>
                  <p style={styles.slotDate}>
                    Date: {startTime.toLocaleDateString()}
                  </p>
                  <p style={styles.slotPrice}>Price: ₹{slot.price}</p>
                  <p style={{ color: slot.isBooked ? 'red' : 'green', fontWeight: '500' }}>
                    {slot.isBooked ? "Booked" : "Available"}
                  </p>
                </div>
                {
                !slot.isBooked && <Link to={'/slot-booking'} state={{ slot, doctorId }}>
                <button style={styles.button}>Book Slot</button>
                </Link>
                }
              </div>
            );
          })}
        </div>
      ) : (
        <div style={styles.noSlots}>
          <img src={img2} alt="No slots" style={styles.noSlotsImg} />
          <h2 style={styles.noSlotsTitle}>No Slots Available</h2>
          <p style={styles.noSlotsText}>
            Sorry, this doctor has no available slots at the moment. Please check back later or select another doctor.
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
    page: {
      minHeight: "100vh",
      padding: "2rem 4rem",
      backgroundColor: "#e6f0ff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "2rem",
      width: "100%",
      maxWidth: "1200px",
    },
    card: {
      backgroundColor: "#fff",
      borderRadius: "20px",
      padding: "1.5rem",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      border: "1px solid #dfe6f0",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    slotTime: {
      fontSize: "1.2rem",
      fontWeight: "600",
      color: "#0d6efd",
      marginBottom: "0.5rem",
    },
    slotDate: {
      fontSize: "0.95rem",
      color: "#555",
      marginBottom: "0.25rem",
    },
    slotPrice: {
      fontSize: "0.95rem",
      color: "#555",
      marginBottom: "0.25rem",
    },
    button: {
      marginTop: "1rem",
      padding: "0.75rem 1rem",
      backgroundColor: "#0d9eff",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "500",
      transition: "background 0.3s",
    },
    noSlots: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: "5rem",
      textAlign: "center",
    },
    noSlotsImg: {
      width: "250px",
      marginBottom: "1.5rem",
    },
    noSlotsTitle: {
      fontSize: "2rem",
      fontWeight: "700",
      color: "#0d6efd",
      marginBottom: "0.5rem",
    },
    noSlotsText: {
      fontSize: "1rem",
      color: "#555",
      maxWidth: "500px",
    },
    loadingContainer: {
      height: "70vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      fontSize: "1.2rem",
      color: "#555",
    },
  };
  
  export default AvailableSlots;