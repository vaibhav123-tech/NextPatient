// contexts/doctor.jsx

/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */
import { createContext, useContext, useState, useEffect } from "react";
import { socket } from "../socket";

const DoctorAuthContext = createContext();

export const DoctorAuthProvider = ({ children }) => {
  const [doctor, setDoctor] = useState(() => {
    try {
      const storedDoctor = localStorage.getItem("doctor");
      // Make sure you store the object that contains the token
      return storedDoctor ? JSON.parse(storedDoctor) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    // Check for doctor object and the token
    if (doctor && doctor.token) {
      // Set the token for the handshake before connecting
      socket.auth = { token: doctor.token };

      // Now connect
      socket.connect();
      
      // Handle the connection event
      const handleConnect = () => {
        console.log("Doctor socket connected:", socket.id);
        // The doctor object from login has { id, email, name }
        socket.emit("join", doctor.doctor.id); 
        console.log(`Doctor ${doctor.doctor.id} emitted 'join' event.`);
      };

      // Listen for the connect event
      socket.on("connect", handleConnect);
      
      // Cleanup the listener
      return () => {
        socket.off("connect", handleConnect);
      };

    } else {
      socket.disconnect();
    }
  }, [doctor]);

  const login = (doctorData) => {
    // doctorData from your API is { message, token, doctor }
    setDoctor(doctorData);
    localStorage.setItem("doctor", JSON.stringify(doctorData));
  };

  const logout = () => {
    setDoctor(null);
    localStorage.removeItem("doctor");
    socket.disconnect();
  };

  return (
    <DoctorAuthContext.Provider value={{ doctor, login, logout }}>
      {children}
    </DoctorAuthContext.Provider>
  );
};

export const useDoctorAuth = () => useContext(DoctorAuthContext);