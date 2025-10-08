/* eslint-disable no-unused-vars */
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "../Contexts/Patient";

const Reviews = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const appointment = location.state?.app;

  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const {user} = useAuth();


  if (!appointment) {
    return (
      <div style={styles.page}>
        <p>No appointment selected for review.</p>
      </div>
    );
  }

  const doctor_id = appointment.doctor._id || appointment.doctor; // handle populated or plain id
  

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.post(
        "http://localhost:3000/patients/reviews",
        {
          doctor_id,
          rating,
          comment,
        },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );

      alert("✅ Review submitted successfully!");
      navigate("/appointments"); 

    } catch (err) {
      console.error(err);
      setError("Failed to submit review. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add Review for Dr. {appointment.doctor.name || ""}</h2>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Rating (1–5):</label>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Comment:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={styles.textarea}
            rows="4"
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button
          style={styles.button}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Review"}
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
    padding: "2rem",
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
    marginBottom: "1.5rem",
    color: "#0d6efd",
  },
  inputGroup: {
    textAlign: "left",
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "500",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "0.6rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  textarea: {
    width: "100%",
    padding: "0.6rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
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

export default Reviews;
