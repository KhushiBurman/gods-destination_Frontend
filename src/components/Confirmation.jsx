import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Confirmation() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login");
      return;
    }

    // Fetch all confirmed bookings for this user
    const allBookings = JSON.parse(localStorage.getItem("bookings")) || {};
    const userBookings = allBookings[loggedInUser.email] || [];
    setBookings(userBookings);
  }, [navigate]);

  const handleCancelBooking = (index) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      const allBookings = JSON.parse(localStorage.getItem("bookings")) || {};
      const userBookings = allBookings[loggedInUser.email] || [];

      // Remove selected booking
      const updatedBookings = userBookings.filter((_, i) => i !== index);
      allBookings[loggedInUser.email] = updatedBookings;

      // Save updated data
      localStorage.setItem("bookings", JSON.stringify(allBookings));
      setBookings(updatedBookings);
      alert("Booking cancelled successfully ❌");
    }
  };

  if (bookings.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "5rem",
          color: "#1565c0",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <h2>⚠️ No confirmed bookings yet</h2>
        <button
          onClick={() => navigate("/temples")}
          style={{
            marginTop: "1rem",
            backgroundColor: "#1565c0",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🛕 Explore Temples
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "2rem auto",
        background: "white",
        padding: "2rem",
        borderRadius: "16px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#0d47a1",
          marginBottom: "1.5rem",
        }}
      >
        🎉 Your Confirmed Bookings
      </h2>

      {bookings.map((booking, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #e0e0e0",
            borderRadius: "10px",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            backgroundColor: "#f9fbff",
          }}
        >
          <h3 style={{ color: "#1565c0", marginBottom: "0.5rem" }}>
            🛕 {booking.templeName}
          </h3>
          <p>
            <strong>Visitor Name:</strong> {booking.name}
          </p>
          <p>
            <strong>Travel Date:</strong> {booking.date}
          </p>
          <p>
            <strong>Number of Persons:</strong> {booking.persons}
          </p>
          <p>
            <strong>Payment Mode:</strong> {booking.payment}
          </p>
          {booking.bookedOn && (
            <p>
              <strong>Booked On:</strong> {booking.bookedOn}
            </p>
          )}

          {/* ❌ Cancel Button */}
          <button
            onClick={() => handleCancelBooking(index)}
            style={{
              marginTop: "1rem",
              backgroundColor: "#e53935",
              color: "white",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#c62828")}
            onMouseOut={(e) => (e.target.style.background = "#e53935")}
          >
            ❌ Cancel Booking
          </button>
        </div>
      ))}

      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => navigate("/temples")}
          style={{
            backgroundColor: "#42a5f5",
            color: "white",
            border: "none",
            padding: "10px 25px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "1rem",
          }}
          onMouseOver={(e) => (e.target.style.background = "#64b5f6")}
          onMouseOut={(e) => (e.target.style.background = "#42a5f5")}
        >
          ➕ Book Another Temple
        </button>
      </div>
    </div>
  );
}
