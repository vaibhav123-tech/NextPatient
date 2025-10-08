/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
/* eslint-disable react-refresh/only-export-components */
import {socket} from "../socket";
import { createContext , useState,useContext } from "react";
import {useEffect} from "react";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  
  const [user, setUser] = useState(()=>{
    try{
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    }catch {
      return null;
    }
  });

  useEffect(() => {
    if (user && user.token) {
      socket.auth = { token: user.token };

      socket.connect();
      
      const handleConnect = () => {
        console.log("User socket connected:", socket.id);
        socket.emit("join", user.User.id); 
        console.log(`user ${user.User.id} emitted 'join' event.`);
      };

      socket.on("connect", handleConnect);
      
      return () => {
        socket.off("connect", handleConnect);
      };

    } else {
      socket.disconnect();
    }
  }, [user]);


  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user",JSON.stringify(userData));
    
  }
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    socket.disconnect();
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);