import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Booking() {
  const { name } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    date: "",
    persons: "",
    payment: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("Please log in first!");
      navigate("/login");
      return;
    }

    // ✅ Create a new booking entry
    const newBooking = {
      id: Date.now(),
      templeName: name,
      ...form,
      userEmail: loggedInUser.email,
      bookedOn: new Date().toLocaleString(),
    };

    // ✅ Store booking per user
    const allBookings = JSON.parse(localStorage.getItem("bookings")) || {};
    const userBookings = allBookings[loggedInUser.email] || [];

    // ✅ Limit to 3 active bookings per user (optional safety check)
    if (userBookings.length >= 3) {
      alert("⚠️ You have reached your booking limit (3). Please cancel one before booking again.");
      return;
    }

    userBookings.push(newBooking);
    allBookings[loggedInUser.email] = userBookings;

    localStorage.setItem("bookings", JSON.stringify(allBookings));

    // ✅ Show confirmation message
    alert(`🎉 Booking confirmed for ${name} on ${form.date}`);

    // ✅ Redirect to confirmation page
    navigate("/confirmation", { state: { templeName: name, form } });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #e3f2fd, #ffffff)",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2rem 2.5rem",
          borderRadius: "14px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
          width: "100%",
          maxWidth: "480px",
        }}
      >
        <h2
          style={{
            color: "#0d47a1",
            textAlign: "center",
            marginBottom: "1.5rem",
          }}
        >
          🛕 Book Your Visit to <br />
          <span style={{ color: "#1565c0" }}>{name}</span>
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <div>
            <label style={{ color: "#0d47a1", fontWeight: "600" }}>
              Your Name:
            </label>
            <input
              type="text"
              required
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #90caf9",
                marginTop: "6px",
              }}
            />
          </div>

          <div>
            <label style={{ color: "#0d47a1", fontWeight: "600" }}>
              Travel Date:
            </label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #90caf9",
                marginTop: "6px",
              }}
            />
          </div>

          <div>
            <label style={{ color: "#0d47a1", fontWeight: "600" }}>
              Number of Persons:
            </label>
            <input
              type="number"
              min="1"
              required
              placeholder="Enter number of visitors"
              value={form.persons}
              onChange={(e) => setForm({ ...form, persons: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #90caf9",
                marginTop: "6px",
              }}
            />
          </div>

          <div>
            <label style={{ color: "#0d47a1", fontWeight: "600" }}>
              Payment Option:
            </label>
            <select
              required
              value={form.payment}
              onChange={(e) => setForm({ ...form, payment: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #90caf9",
                marginTop: "6px",
              }}
            >
              <option value="">Select</option>
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Net Banking</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              background: "#0d47a1",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "12px",
              fontSize: "1rem",
              fontWeight: "bold",
              marginTop: "1rem",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#1565c0")}
            onMouseOut={(e) => (e.target.style.background = "#0d47a1")}
          >
            ✅ Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
