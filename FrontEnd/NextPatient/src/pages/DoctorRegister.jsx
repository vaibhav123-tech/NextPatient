import { useState } from "react";
import axios from "axios";
import { useDoctorAuth } from "../Contexts/Doctor";
import { useNavigate } from "react-router-dom";
import login_img from "../assets/doctor-login.png";

const DoctorRegister = () => {
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useDoctorAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/doctors/register", {
        name,
        specialization,
        age,
        email,
        phone,
        experience,
        password,
      });

      // Save doctor in context + localStorage
      login(res.data.User, res.data.token);
      localStorage.setItem("doctorToken", res.data.token);
      localStorage.setItem("doctor", JSON.stringify(res.data.User));

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      {/* Left image section */}
      <div style={styles.imageContainer}>
        <img src={login_img} alt="Doctor Register" style={styles.image} />
      </div>

      {/* Right form section */}
      <div style={styles.card}>
        <h2 style={styles.title}>Join as a Doctor</h2>
        <p style={styles.subtitle}>Register to access your doctor dashboard</p>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="text"
            placeholder="Specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="number"
            placeholder="Experience (in years)"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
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
            Register
          </button>
        </form>
        <p style={styles.signupText}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/doctor-login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100%",
    background: "linear-gradient(135deg, #0d9eff, #005bb5)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflow: "hidden",
    marginTop: "2px",
  },
  imageContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: "90%",
    maxWidth: "500px",
    objectFit: "contain",
    animation: "fadeIn 1s ease",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: "0px",
    padding: "4rem 3rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
  },
  title: {
    marginBottom: "0.5rem",
    color: "#0d9eff",
    fontSize: "2rem",
    fontWeight: "700",
  },
  subtitle: {
    marginBottom: "2rem",
    color: "#555",
    fontSize: "1rem",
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
    padding: "1rem",
    borderRadius: "8px",
    border: "1.5px solid #0d9eff",
    fontSize: "1rem",
    transition: "all 0.3s",
    outline: "none",
  },
  button: {
    padding: "1rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0d9eff",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "all 0.3s",
  },
  signupText: {
    marginTop: "1.5rem",
    fontSize: "0.95rem",
    color: "#555",
    textAlign: "center",
  },
  link: {
    cursor: "pointer",
    color: "#0d9eff",
    fontWeight: "600",
  },
};

export default DoctorRegister;
