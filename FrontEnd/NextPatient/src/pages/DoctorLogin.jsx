/* eslint-disable no-unused-vars */
// DoctorLogin.jsx
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import login_img from "../assets/doctor-login.png"; 
import { useDoctorAuth } from "../Contexts/Doctor";
const DoctorLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {login} = useDoctorAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  try {
    const res = await axios.post("http://localhost:3000/doctors/login", {
      email,
      password,
      name,
    });

    const doctorData = res.data.doctor; 
    login(res.data.doctor);
    localStorage.setItem("doctorToken", res.data.token); 
     localStorage.setItem("doctor", JSON.stringify(doctorData));
    setTimeout(() => navigate("/"), 50); // redirect to home
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};


  return (
    <div style={styles.container}>
      <div>
        <img src={login_img} alt="Doctor Login" style={styles.image} />
      </div>
      <div style={styles.card}>
        <h2 style={styles.title}>Doctor Login</h2>
        <p style={styles.subtitle}>Login to manage your appointments</p>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/doctor-register")}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #0d9eff, #005bb5)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    gap: "2rem",
  },
  image: {
    width: "380px",
    maxWidth: "100%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "3rem 2.5rem",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    margin: "0 0 0.5rem 0",
    color: "#0d9eff",
    fontSize: "2rem",
    fontWeight: "700",
  },
  subtitle: {
    marginBottom: "2rem",
    color: "#555",
    fontSize: "0.95rem",
  },
  error: {
    color: "red",
    marginBottom: "1rem",
    fontWeight: "500",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.9rem 1rem",
    borderRadius: "8px",
    border: "1.5px solid #0d9eff",
    fontSize: "1rem",
  },
  button: {
    padding: "0.9rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0d9eff",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "1rem",
  },
  signupText: {
    marginTop: "1.5rem",
    fontSize: "0.9rem",
    color: "#555",
  },
  link: {
    cursor: "pointer",
    color: "#0d9eff",
    fontWeight: "600",
  },
};

export default DoctorLogin;
