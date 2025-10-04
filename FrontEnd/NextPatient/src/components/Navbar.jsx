/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useAuth } from "../Contexts/Patient";
import { useDoctorAuth } from "../Contexts/Doctor";
import avatar from "../assets/OIP.jpg"; // Patient avatar
import docAvatar from "../assets/doc.jpg"; // Doctor avatar
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user: patient, logout: patientLogout } = useAuth();
  const { doctor, logout: doctorLogout } = useDoctorAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  
  return (
    <nav style={styles.navbar}>
      <h3 style={styles.logo}>NextPatient</h3>
      <div style={styles.menu}>
        {patient ? (
          // ---------------- PATIENT LOGGED IN ----------------
          <div style={styles.avatarContainer}>
            <Link to="/get_doctors">
              <img src={docAvatar} alt="Doctors" style={styles.avatar} />
            </Link>
            <img
              src={avatar}
              alt="Patient Avatar"
              style={styles.avatar}
              onClick={toggleDropdown}
            />
            {showDropdown && (
              <div style={styles.dropdown}>
                <Link to="/profile" style={styles.dropdownItem}>Profile</Link>
                <Link to="/appointments" style={styles.dropdownItem}>Booked Appointments</Link>
                <Link to="/available-slots" style={styles.dropdownItem}>Available Slots</Link>
                <button
                  onClick={patientLogout}
                  style={{ ...styles.dropdownItem, border: "none", background: "none" }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : doctor ? (
          // ---------------- DOCTOR LOGGED IN ----------------
          <div style={styles.avatarContainer}>
            <img
              src={docAvatar}
              alt="Doctor Avatar"
              style={styles.avatar}
              onClick={toggleDropdown}
            />
            {showDropdown && (
              <div style={styles.dropdown}>
                <Link to="/doctor-profile" style={styles.dropdownItem}>Profile</Link>
                <Link to="/create-slot" style={styles.dropdownItem}>Create Slots</Link>
                <Link to="/view-slots"  style={styles.dropdownItem}>My Appointments</Link>
                <Link to="/doctor-messages" style={styles.dropdownItem}>Messages</Link>
                <button
                  onClick={doctorLogout}
                  style={{ ...styles.dropdownItem, border: "none", background: "none" }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          // ---------------- NO ONE LOGGED IN ----------------
          <>
            <Link to="/login">
              <button style={styles.button}>Patient</button>
            </Link>
            <Link to="/login-doc">
              <button style={{ ...styles.button, backgroundColor: "#0d9eff", color: "#fff" }}>
                Doctor
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "2rem 10rem",
    alignItems: "center",
    backgroundColor: "#e6f0ff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    margin: 0,
    fontSize: "1.8rem",
    fontWeight: "bold",
    color: "#0d6efd",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    letterSpacing: "1px",
  },
  menu: { display: "flex", alignItems: "center", gap: "1.5rem" },
  button: {
    padding: "0.8rem 1.5rem",
    cursor: "pointer",
    margin: "8px",
    border: "1.8px solid #0d9eff",
    borderRadius: "5px",
    backgroundColor: "#fff",
    color: "#0d9eff",
    fontWeight: "500",
    transition: "all 0.3s",
    fontSize: "0.95rem",
    gap: "10px",
  },
  avatarContainer: { position: "relative" },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    cursor: "pointer",
    border: "2px solid #0d9eff",
    marginLeft: "50px",
  },
  dropdown: {
    position: "absolute",
    top: "50px",
    right: 0,
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    borderRadius: "5px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    minWidth: "180px",
  },
  dropdownItem: {
    padding: "0.6rem 1rem",
    textDecoration: "none",
    color: "#0d6efd",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.2s",
  },
};

export default Navbar;
