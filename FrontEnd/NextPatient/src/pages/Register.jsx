// RegisterPage.jsx
import { useState } from "react";
import axios from "axios";
import { useAuth } from "../Contexts/Patient";
import { useNavigate } from "react-router-dom";
import register_img from '../assets/register.webp'; // You can use a similar image as login

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [medical, setmedical] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth(); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/patients/register", {
        name,
        email,
        password,
        age,
        gender,
        medical,
      });
      // automatically login after register
      login(res.data.patient, res.data.token);
      navigate("/"); 
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      {/* Left image section */}
      <div style={styles.imageContainer}>
        <img src={register_img} alt="Doctor Register" style={styles.image} />
      </div>

      {/* Right form section */}
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Sign up to start your patient journey</p>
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
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="text"
            placeholder="Medical Complications"
            value={medical}
            onChange={(e) => setmedical(e.target.value)}
            style={styles.input}
            required
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>
        <p style={styles.signupText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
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
  },
  imageContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: "80%",
    maxWidth: "500px",
    objectFit: "contain",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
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

export default RegisterPage;
