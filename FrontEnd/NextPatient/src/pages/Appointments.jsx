/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("patientToken");
        const res = await axios.get(
          "http://localhost:3000/patients/appointments",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setAppointments(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch appointments.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div style={styles.page}>
        <p>Loading appointments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.page}>
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  if (!appointments.length) {
    return (
      <div style={styles.page}>
        <p>No appointments found.</p>
      </div>
    );
  }
  const handlefunc = async (app)=>{
    const slot_id= app.slot._id;
    const token = localStorage.getItem("patientToken");
    console.log(token);
    const res =await axios.post('http://localhost:3000/patients/appointments/cancel',{
      slot_id,
    },{
      headers:{Authorization:`Bearer ${token}`}
    });
    alert(res.data.message);
    setAppointments((prev) =>
        prev.map((a) =>
          a._id === app._id ? { ...a, status: "Cancelled", paymentStatus: "Refunded" } : a
        )
      );
  }
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {appointments.map((app) => (
          <div key={app._id} style={styles.card}>
            <h2 style={styles.title}>Appointment with Dr. {app.doctor.name}</h2>
            <p><strong>Specialization:</strong> {app.doctor.specialization}</p>
            <p>
              <strong>Time:</strong> {new Date(app.slot.startTime).toLocaleString()} -{" "}
              {new Date(app.slot.endTime).toLocaleString()}
            </p>
            <p><strong>Status:</strong> {app.status}</p>
            <p><strong>Payment:</strong> {app.paymentStatus}</p>
            {app.status === "Completed" ? (
  <Link to="/reviews" state={{app}}>
    <button style={styles.button}>
      Add Reviews
    </button>
  </Link>
) : app.status !== "Cancelled" ? (
    <button 
      style={styles.cancelButton}
      onClick={() => handlefunc(app)}
    >
      Cancel Slot
    </button>
) : null}

          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    backgroundColor: "#f3f6fc",
    paddingTop: "2rem",
    paddingLeft: "2rem",
    paddingRight: "2rem",
  },
  container: {
    display: "flex",
    flexDirection: "row",
    gap: "1.5rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "15px",
    boxShadow: "0 6px 14px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "300px",
    marginBottom: "1rem",
  },
  title: {
    fontSize: "1.3rem",
    marginBottom: "1rem",
    color: "#0d6efd",
  },
  button: {
    marginTop: "1rem",
    padding: "0.6rem 1rem",
    backgroundColor: "#0d9eff",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.3s",
    width: "100%",
  },
  cancelButton: {
    marginTop: "1rem",
    padding: "0.6rem 1rem",
    backgroundColor: "#ff4d4f",   // red theme
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.3s",
    width: "100%",
  },
};

export default Appointments;
