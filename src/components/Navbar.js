import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">Task API Demo</span>
        {user && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            {user.role === "ADMIN" && <Link to="/admin">Admin</Link>}
          </>
        )}
      </div>
      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <span className="nav-user">
              {user.name} ({user.role})
            </span>
            <button onClick={logout} className="btn-small">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
