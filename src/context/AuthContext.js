// src/context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);   
  const [token, setToken] = useState(null);  
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null); 

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const register = async (name, email, password) => {
    try {
      await api.post("/auth/register", { name, email, password });
      showMessage("success", "Registered successfully. Please login.");
    } catch (err) {
      const msg = err.response?.data?.error || "Registration failed";
      showMessage("error", msg);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;
      setToken(token);
      setUser(user);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      showMessage("success", "Logged in successfully");
      return true;
    } catch (err) {
      const msg = err.response?.data?.error || "Login failed";
      showMessage("error", msg);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    showMessage("success", "Logged out");
  };

  const value = {
    user,
    token,
    loading,
    message,
    register,
    login,
    logout,
    showMessage,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
