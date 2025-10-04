/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const SlotBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const slot = location.state?.slot;  
  const doctorId = location.state?.doctorId;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleBooking = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("patientToken");
      console.log(token);
      console.log(slot._id);
      console.log(doctorId);
      const bookRes = await axios.post(
        "http://localhost:3000/patients/appointments/book",
        {
          slot_id: slot._id,
          doctor_id: doctorId,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const appointment = bookRes.data;
      console.log(appointment);
      // Step 2: Make payment
      const payRes = await axios.post(
        "http://localhost:3000/patients/payment",
        {
          appointment_id: appointment._id,
          amount: slot.price,
          paymentType: "Slot", // or "UPI"
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Slot booked and payment successful!");
      navigate("/"); // redirect to My Appointments page
    } catch (err) {
      console.error(err);
      setError("Failed to book slot. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!slot) {
    return (
      <div style={styles.page}>
        <p>No slot details provided.</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Confirm Your Booking</h2>
        <p><strong>Time:</strong> {slot.startTime} - {slot.endTime}</p>
        <p><strong>Price:</strong> ₹{slot.price}</p>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button
          style={styles.button}
          onClick={handleBooking}
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay & Book"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f6fc",
  },
  card: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "15px",
    boxShadow: "0 6px 14px rgba(0,0,0,0.1)",
    width: "400px",
    textAlign: "center",
  },
  title: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    color: "#0d6efd",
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
    width: "100%",
  },
};

export default SlotBooking;
