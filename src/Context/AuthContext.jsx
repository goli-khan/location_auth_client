import axios from "axios";
import React, { createContext, useCallback, useContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  const login = useCallback(async (email, password) => {
    try {
      console.log(email, password);
      const response = await axios.post("http://localhost:8080", {
        email,
        password,
      });
      if (!response) throw new Error("loign fialed");

      const data = response.data;
      console.log(data)
      console.log(data.token)
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("token", data.token);
      return data;
    } catch (error) {
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  }, []);
  const value = {
    login,
    logout,
    token,
    user,
    isAuthenticated: !!token,
    isAdmin: user?.role == "admin",
    isDriver: user?.role == "driver",
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
