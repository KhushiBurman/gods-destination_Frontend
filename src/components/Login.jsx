import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Check for matching user
    const user = users.find(
      (u) => u.email === email.trim() && u.password === password
    );

    if (user) {
      // ✅ Store logged-in user
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      setError("");
      navigate("/home"); // redirect to Home page
    } else {
      setError("Invalid email or password. Please try again.");
    }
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
          width: "360px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2E86C1", marginBottom: "0.3rem" }}>
          Welcome Back
        </h2>
        <p style={{ color: "#666", marginBottom: "1.5rem" }}>
          Login to continue your divine journey ✨
        </p>

        <form onSubmit={handleLogin}>
          <div style={{ textAlign: "left", marginBottom: "1rem" }}>
            <label style={{ color: "#1A5276", fontWeight: "600" }}>Email</label>
            <input
              type="email"
              placeholder="Enter your registered email"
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

          <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
            <label style={{ color: "#1A5276", fontWeight: "600" }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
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

          {error && (
            <p style={{ color: "red", fontSize: "0.9rem", marginBottom: "1rem" }}>
              {error}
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
            Login
          </button>
        </form>

        <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
          Don’t have an account?{" "}
          <Link to="/register" style={{ color: "#2E86C1", fontWeight: "600" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
