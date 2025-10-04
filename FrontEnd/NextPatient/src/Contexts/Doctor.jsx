/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */
// Contexts/Doctor.jsx
import { createContext, useContext, useState, useEffect } from "react";

const DoctorAuthContext = createContext();

export const DoctorAuthProvider = ({ children }) => {
  
  const [doctor, setDoctor] = useState(() => {
  try {
    const storedDoctor = localStorage.getItem("doctor");
    return storedDoctor ? JSON.parse(storedDoctor) : null;
  } catch {
    return null;
  }
});


  const login = (doctorData) => {
    setDoctor(doctorData);
    localStorage.setItem("doctor", JSON.stringify(doctorData));
  };

  const logout = () => {
    setDoctor(null);
    localStorage.removeItem("doctor");
  };

  return (
    <DoctorAuthContext.Provider value={{ doctor, login, logout }}>
      {children}
    </DoctorAuthContext.Provider>
  );
};

export const useDoctorAuth = () => useContext(DoctorAuthContext);
