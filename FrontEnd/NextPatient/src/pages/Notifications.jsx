/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
import axios from "axios";
import { useEffect, useState } from "react";

const Notifications = () => {
  const [notify, setNotify] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("patientToken");
        const res = await axios.get(
          "http://localhost:3000/patients/notifications",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setNotify(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch notifications.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  if (loading) {
    return (
      <div style={styles.page}>
        <p>Loading notifications...</p>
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

  if (!notify.length) {
    return (
      <div style={styles.page}>
        <p>No notifications yet.</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {notify.map((n) => (
          <div key={n._id} style={styles.card}>
            <h2 style={styles.title}>Notification</h2>
            <p>
              <strong>From Doctor:</strong> {n.doctor?.name} (
              {n.doctor?.email})
            </p>
            <p>
              <strong>Appointment Time:</strong>{" "}
              {n.appointment?.slot?.startTime
                ? new Date(n.appointment.slot.startTime).toLocaleString()
                : "N/A"}
            </p>
            <p>
              <strong>Status:</strong> {n.appointment?.status || "N/A"}
            </p>
            <p>
              <strong>Message:</strong> {n.message}
            </p>
            <p style={styles.timestamp}>
              Sent at: {new Date(n.createdAt).toLocaleString()}
            </p>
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
    padding: "1.5rem",
    borderRadius: "15px",
    boxShadow: "0 6px 14px rgba(0,0,0,0.1)",
    textAlign: "left",
    width: "340px",
    marginBottom: "1rem",
  },
  title: {
    fontSize: "1.3rem",
    marginBottom: "1rem",
    color: "#0d6efd",
    textAlign: "center",
  },
  timestamp: {
    marginTop: "1rem",
    fontSize: "0.85rem",
    color: "#6c757d",
  },
};

export default Notifications;
