/* eslint-disable no-unused-vars */
import axios from "axios";
import { useState } from "react";
import {useNavigate} from 'react-router-dom';
const CreateSlots = () => {
  const [start, setstart] = useState("");
  const [end, setend] = useState("");
  const [price, setprice] = useState("");
  const [date,setdate] = useState("");
  const navigate = useNavigate();

  const handlefunc = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("doctorToken");
    try {
      const res = await axios.post(
      "http://localhost:3000/doctors/slots",
      {
        start_time: start,
        end_time: end,
        price,
        date,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`, // send token
        },
      }
    );
      console.log("Slot created:", res.data);
      setstart("");
      setend("");
      setprice("");
      alert('slot created');
      navigate('/');

    } catch (err) {
      console.error("Error creating slot:", err);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create New Slot</h2>
        <form onSubmit={handlefunc} style={styles.form}>
          <label style={styles.label}>Enter Start Time</label>
          <input
            type="text"
            placeholder="e.g. 10:00 AM"
            value={start}
            onChange={(e) => setstart(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.label}>Enter End Time</label>
          <input
            type="text"
            placeholder="e.g. 11:00 AM"
            value={end}
            onChange={(e) => setend(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.label}>Price</label>
          <input
            type="number"
            placeholder="e.g. 500"
            value={price}
            onChange={(e) => setprice(e.target.value)}
            style={styles.input}
            required
          />
          <label style={styles.label}>Date</label>
          <input
            type="date"
            placeholder="12-10-2008"
            value={date}
            onChange={(e) => setdate(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Create Slot
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#e6f0ff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
  },
  card: {
    backgroundColor: "#fff",
    padding: "2rem 3rem",
    borderRadius: "20px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#0d6efd",
    marginBottom: "1.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
  },
  label: {
    fontSize: "1rem",
    color: "#444",
    textAlign: "left",
  },
  input: {
    padding: "0.9rem 1rem",
    borderRadius: "10px",
    border: "1.5px solid #0d9eff",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    marginTop: "1rem",
    padding: "0.9rem 1rem",
    backgroundColor: "#0d9eff",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1rem",
    transition: "background 0.3s",
  },
};

export default CreateSlots;
