/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

// REMOVED: toast import is no longer needed
// import { toast } from 'react-toastify';

// CORRECTED: Import socket instance for real-time updates
import { socket } from "../socket";

import Modal from "../components/Modal"; 
import ChatBox from "../components/Chatbox";

// CORRECTED: It's better practice to get user data and token from the context.
// This keeps your components clean and ensures data is consistent across the app.
import { useAuth } from "../Contexts/Patient";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [selectedAppointmentForChat, setSelectedAppointmentForChat] = useState(null);

  // CORRECTED: Get user and token from Auth context
  const { user } = useAuth();
  const token = user?.token;

  // Effect to fetch initial appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      if (!token) {
        setError("You must be logged in to see appointments.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError("");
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
  }, [token]);

  // CORRECTED: Add a useEffect to listen for real-time socket events
  useEffect(() => {
    // Function to handle any status update
    const handleAppointmentUpdate = (data) => {
      setAppointments((prevAppointments) =>
        prevAppointments.map((app) =>
          app._id === data.appointmentId ? { ...app, status: data.status } : app
        )
      );
      // REVERTED: Changed toast to alert
      alert(`An appointment status was updated to: ${data.status}`);
    };
    
    // Listen for different events that might be emitted from the server
    socket.on('appointmentStatus', handleAppointmentUpdate);

    // Cleanup: It's crucial to remove listeners when the component unmounts
    return () => {
      socket.off('appointmentStatus', handleAppointmentUpdate);
    };
  }, []); // Empty dependency array means this effect runs once on mount


  const handleCancel = async (app) => {
    try {
      const slot_id = app.slot._id;
      const res = await axios.post('http://localhost:3000/patients/appointments/cancel', {
        slot_id,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // REVERTED: Use alert instead of toast
      alert(res.data.message || "Appointment cancelled successfully.");
      
      // The socket listener above could also handle this, but a manual update is faster.
      setAppointments((prev) =>
        prev.map((a) =>
          a._id === app._id ? { ...a, status: "Cancelled", paymentStatus: "Refunded" } : a
        )
      );
    } catch (error) {
      // REVERTED: Use alert instead of toast
      alert(error.response?.data?.message || "Failed to cancel appointment.");
      console.error("Cancellation error:", error);
    }
  };

  if (loading) {
    return <div style={styles.page}><p>Loading appointments...</p></div>;
  }
  if (error) {
    return <div style={styles.page}><p style={{ color: "red" }}>{error}</p></div>;
  }
  if (!appointments.length) {
    return <div style={styles.page}><p>No appointments found.</p></div>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {appointments.map((app) => (
          <div key={app._id} style={styles.card}>
            <h2 style={styles.title}>Dr. {app.doctor.name}</h2>
            <p><strong>Specialization:</strong> {app.doctor.specialization}</p>
            <p>
              <strong>Time:</strong> {new Date(app.slot.startTime).toLocaleString()}
            </p>
            <p><strong>Status:</strong> <span style={styles.status(app.status)}>{app.status}</span></p>
            <p><strong>Payment:</strong> {app.paymentStatus}</p>

            <div style={styles.buttonGroup}>
              {app.status === "Completed" ? (
                <Link to="/reviews" state={{ app }}>
                  <button style={styles.button}>Add Review</button>
                </Link>
              ) : app.status !== "Cancelled" && app.status !== "No-show" ? (
                <button style={styles.cancelButton} onClick={() => handleCancel(app)}>
                  Cancel
                </button>
              ) : null}

              {app.status !== "Cancelled" && (
                <button style={styles.button} onClick={() => setSelectedAppointmentForChat(app)}>
                  Chat with Doctor
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedAppointmentForChat && (
        <Modal onClose={() => setSelectedAppointmentForChat(null)}>
          <ChatBox
            receiverId={selectedAppointmentForChat.doctor._id}
            receiverName={`Dr. ${selectedAppointmentForChat.doctor.name}`}
            onClose={() => setSelectedAppointmentForChat(null)}
          />
        </Modal>
      )}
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
  // CORRECTED: Dynamic style function for status badge
  status: (status) => ({
    fontWeight: 'bold',
    padding: '2px 8px',
    borderRadius: '12px',
    color: 'white',
    backgroundColor: 
      status === 'Completed' ? '#28a745' : // green
      status === 'Scheduled' ? '#17a2b8' : // cyan
      status === 'Cancelled' ? '#dc3545' : // red
      status === 'No-show' ? '#6c757d' : // grey
      '#ffc107', // yellow for pending
  }),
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
    backgroundColor: "#ff4d4f",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.3s",
    width: "100%",
  },
  buttonGroup: {
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    alignItems: 'center',
  }
};

export default Appointments;

