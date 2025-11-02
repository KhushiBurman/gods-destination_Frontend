import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // ✅ Check login status
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login"); // redirect if not logged in
    } else {
      setUser(loggedInUser);
    }
  }, [navigate]);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  if (!user) return null; // prevent flash before redirect

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <h1>
          Welcome back, <span>{user.name || user.email}</span> 🙏
        </h1>
        <p>
          Your one-stop app to explore, plan, and book temple visits — customized by
          season and festival schedules.
        </p>

        <div className="home-buttons">
          <Link to="/temples">
            <button className="home-btn">Explore Temples</button>
          </Link>
          <Link to="/dashboard">
            <button className="home-btn secondary">Go to Dashboard</button>
          </Link>
          <button onClick={handleLogout} className="home-btn outline">
            Logout
          </button>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="info-section">
        <h2>Plan Your Divine Journey</h2>
        <p>
          Discover temples across India with detailed insights on rituals, timings,
          and peak seasons. Our smart planner helps you align your visit with
          festivals and special occasions.
        </p>
      </section>
    </div>
  );
}
