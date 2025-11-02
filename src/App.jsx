import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import TempleList from "./components/TempleList";
import TempleDetail from "./components/TempleDetail";
import Booking from "./components/Booking";
import Confirmation from "./components/Confirmation";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";

// 🔒 Private Route - protect restricted pages
function PrivateRoute({ children }) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  return loggedInUser ? children : <Navigate to="/login" replace />;
}

// 🌐 Navbar (visible on all authenticated pages)
function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleSelect = (e) => {
    const value = e.target.value;
    if (value === "logout") {
      onLogout();
      navigate("/login");
    } else if (value) {
      navigate(value);
    }
  };

  // Hide navbar on login/register pages only
  if (["/login", "/register"].includes(location.pathname)) {
    return null;
  }

  return (
    <header
      style={{
        backgroundColor: "#2E86C1",
        color: "white",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
      }}
    >
      {/* Left Side: Logo and tagline */}
      <div style={{ cursor: "pointer" }} onClick={() => navigate("/home")}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>🛕 God's Destination</h1>
        <p style={{ marginTop: "0.3rem", fontSize: "0.9rem" }}>
          Season & Festival-Aware Temple Trip Planner
        </p>
      </div>

      {/* Right Side: Dropdown + User */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <span style={{ fontWeight: "bold", fontSize: "1rem" }}>
          🙏 {loggedInUser?.email?.split("@")[0]}
        </span>

        <select
          onChange={handleSelect}
          defaultValue=""
          style={{
            padding: "0.6rem 1rem",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "white",
            color: "#2E86C1",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          <option value="" disabled>
            🌐 Navigate
          </option>
          <option value="/home">🏠 Home</option>
          <option value="/temples">🏛️ Temples</option>
          <option value="/confirmation">✅ Confirmed Trips</option>
          <option value="/dashboard">📊 Dashboard</option>
          <option value="logout">🚪 Logout</option>
        </select>
      </div>
    </header>
  );
}

// 🚀 Main App Component
export default function App() {
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser"))
  );

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser) setLoggedInUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
  };

  return (
    <Router>
      <div
        style={{
          fontFamily: "Poppins, sans-serif",
          backgroundColor: "#f5f8fb",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ✅ Navbar (always visible for logged-in users) */}
        <Navbar onLogout={handleLogout} />

        {/* 🧭 Main Content Area */}
        <main style={{ flex: 1, padding: "2rem", marginTop: "120px" }}>
          <Routes>
            {/* 🏁 Default route */}
            <Route
              path="/"
              element={
                loggedInUser ? <Navigate to="/home" /> : <Navigate to="/login" />
              }
            />

            {/* 🪪 Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* 🔐 Private Routes */}
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/temples"
              element={
                <PrivateRoute>
                  <TempleList />
                </PrivateRoute>
              }
            />
            <Route
              path="/temple/:name"
              element={
                <PrivateRoute>
                  <TempleDetail />
                </PrivateRoute>
              }
            />
            <Route
              path="/booking/:name"
              element={
                <PrivateRoute>
                  <Booking />
                </PrivateRoute>
              }
            />
            <Route
              path="/confirmation"
              element={
                <PrivateRoute>
                  <Confirmation />
                </PrivateRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />

            {/* 🌐 Catch-All Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* 🦶 Footer */}
        {loggedInUser && (
          <footer
            style={{
              backgroundColor: "#2E86C1",
              color: "white",
              textAlign: "center",
              padding: "1rem",
              marginTop: "auto",
              fontSize: "0.9rem",
            }}
          >
            © {new Date().getFullYear()} God's Destination — Plan your divine journey
          </footer>
        )}
      </div>
    </Router>
  );
}
