// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.removeItem("loggedInUser");
      navigate("/login");
    }
  };

  return (
    <nav
      style={{
        backgroundColor: "#1565c0",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 25px",
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
        boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
      }}
    >
      <h2 style={{ margin: 0, fontWeight: "700", fontSize: "1.4rem" }}>🛕 Gods Destination</h2>

      {loggedInUser && (
        <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
          <Link to="/home" style={linkStyle}>Home</Link>
          <Link to="/temples" style={linkStyle}>Temples</Link>
          <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
          <Link to="/confirmation" style={linkStyle}>Confirmation</Link>

          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#0d47a1",
              color: "white",
              border: "none",
              padding: "8px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#1976d2")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#0d47a1")}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  fontSize: "1rem",
  transition: "0.3s",
};
