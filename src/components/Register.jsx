import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Retrieve existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const existingUser = users.find((u) => u.email === email.trim());
    if (existingUser) {
      setError("User with this email already exists. Please login.");
      return;
    }

    // Add new user
    const newUser = { name, email: email.trim(), password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setSuccess("Registration successful! Redirecting to login...");
    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#eaf3fb",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "2.5rem",
          borderRadius: "15px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
          width: "380px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2E86C1", marginBottom: "0.3rem" }}>
          Create Account
        </h2>
        <p style={{ color: "#666", marginBottom: "1.5rem" }}>
          Join the divine journey 🌸
        </p>

        <form onSubmit={handleRegister}>
          <div style={{ textAlign: "left", marginBottom: "1rem" }}>
            <label style={{ color: "#1A5276", fontWeight: "600" }}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "0.3rem",
              }}
            />
          </div>

          <div style={{ textAlign: "left", marginBottom: "1rem" }}>
            <label style={{ color: "#1A5276", fontWeight: "600" }}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "0.3rem",
              }}
            />
          </div>

          <div style={{ textAlign: "left", marginBottom: "1rem" }}>
            <label style={{ color: "#1A5276", fontWeight: "600" }}>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "0.3rem",
              }}
            />
          </div>

          <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
            <label style={{ color: "#1A5276", fontWeight: "600" }}>
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "0.3rem",
              }}
            />
          </div>

          {error && (
            <p style={{ color: "red", fontSize: "0.9rem", marginBottom: "1rem" }}>
              {error}
            </p>
          )}
          {success && (
            <p style={{ color: "green", fontSize: "0.9rem", marginBottom: "1rem" }}>
              {success}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#2E86C1",
              color: "white",
              padding: "0.8rem",
              borderRadius: "8px",
              border: "none",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </form>

        <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#2E86C1", fontWeight: "600" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
