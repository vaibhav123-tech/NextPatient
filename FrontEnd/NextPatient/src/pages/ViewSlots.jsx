/* eslint-disable no-unused-vars */
import axios from "axios";
import { useState, useEffect } from "react";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [state,setstate] = useState(false);
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("doctorToken");
        const res = await axios.get(
          "http://localhost:3000/doctors/my-appointments",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setAppointments(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch appointments.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const handleAction = async (id, action) => {
    try {
      const token = localStorage.getItem("doctorToken");

      console.log(`Performing ${action} on appointment ${id}`);

      if(action == 'Completed'){
        await axios.patch(`http://localhost:3000/doctors/appointments/${id}/complete`,{},{
        headers:{Authorization:`Bearer ${token}`}
        });
        setAppointments((prev) =>
      prev.map((app) =>
        app._id === id ? { ...app, status: "Completed" } : app
          )
        );
      }
      if (action === "notify-late") {
  await axios.post(
    `http://localhost:3000/doctors/appointments/${id}/notify-late`,
    {},
    { headers: { Authorization: `Bearer ${token}` } },
  );
  alert("Notification sent to patient!");
  setstate(true);
  }

    if(action === "no-show"){
      await axios.patch(`http://localhost:3000/doctors/appointments/${id}/no-show`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
      alert('notification sent ');
    }

    if(action === "Cancel"){
      await axios.patch(`http://localhost:3000/doctors/appointments/${id}/cancel`,{},{
        headers:{Authorization: `Bearer ${token}`}
      });
      alert('cancelled')
    }

    } catch (err) {
      console.error(err);
      alert("Action failed!");
    }
  };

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

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {appointments.map((app) => (
          <div key={app._id} style={styles.card}>
            <h2 style={styles.title}>Appointment</h2>
            <p>
              <strong>Patient:</strong> {app.patient?.name} (
              {app.patient?.email})
            </p>
            <p>
              <strong>Phone:</strong> {app.patient?.phone}
            </p>
            <p>
              <strong>Time:</strong>{" "}
              {new Date(app.slot.startTime).toLocaleString()} -{" "}
              {new Date(app.slot.endTime).toLocaleString()}
            </p>
            <p>
              <strong>Status:</strong> {app.status}
            </p>
            <p>
              <strong>Payment:</strong> {app.paymentStatus || "N/A"}
            </p>

            {/* Show buttons only if status is "scheduled" */}
            {app.status === "Scheduled" && (
              <div style={styles.buttonGroup}>
                <button
                  style={{ ...styles.button, backgroundColor: "#198754" }}
                  onClick={() => handleAction(app._id, "Completed")}
                >
                  Mark as Completed
                </button>
                <button
                  style={{ ...styles.button, backgroundColor: "#dc3545" }}
                  onClick={() => handleAction(app._id, "no-show")}
                >
                  Mark No Show
                </button>
                {state && (

  <button
    style={{ ...styles.button, backgroundColor: "#0d6efd" }}
    onClick={() => handleAction(app._id, "notify-late")}
  >
    Send Notification
  </button>
)}

                
                <button
                  style={{ ...styles.button, backgroundColor: "#ffc107", color: "#000" }}
                  onClick={() => handleAction(app._id, "Cancel")}
                >
                  Cancel Appointment
                </button>
              </div>
            )}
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
    width: "320px",
    marginBottom: "1rem",
  },
  title: {
    fontSize: "1.3rem",
    marginBottom: "1rem",
    color: "#0d6efd",
  },
  buttonGroup: {
    marginTop: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  button: {
    padding: "0.6rem 1rem",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.2s",
  },
};

export default DoctorAppointments;
