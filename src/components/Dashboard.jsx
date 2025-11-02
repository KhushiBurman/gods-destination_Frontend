import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login");
      return;
    }
    setUser(loggedInUser);

    // ✅ Fetch bookings only for the logged-in user
    const allBookings = JSON.parse(localStorage.getItem("bookings")) || {};
    const userBookings = allBookings[loggedInUser.email] || [];
    setBookings(userBookings);
  }, [navigate]);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  // ✅ Cancel booking (per-user)
  const handleCancelBooking = (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const allBookings = JSON.parse(localStorage.getItem("bookings")) || {};
    const userBookings = allBookings[loggedInUser.email] || [];

    const updatedUserBookings = userBookings.filter((b) => b.id !== id);
    allBookings[loggedInUser.email] = updatedUserBookings;
    localStorage.setItem("bookings", JSON.stringify(allBookings));
    setBookings(updatedUserBookings);

    alert("✅ Booking cancelled successfully!");
  };

  // ✅ Dashboard statistics
  const stats = [
    { label: "Total Visits", value: bookings.length },
    {
      label: "Upcoming Trips",
      value: bookings.filter((b) => new Date(b.date) > new Date()).length,
    },
    { label: "Saved Temples", value: 9 },
  ];

  const latestBooking =
    bookings.length > 0 ? bookings[bookings.length - 1] : null;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>🌸 Welcome, {user?.email?.split("@")[0]}</h2>
        <p style={styles.subheading}>
          View your temple bookings and manage your upcoming visits ✨
        </p>

        {/* ✅ Stats Section */}
        <div style={styles.statsGrid}>
          {stats.map((item, i) => (
            <div key={i} style={styles.statCard}>
              <h3 style={styles.statValue}>{item.value}</h3>
              <p style={styles.statLabel}>{item.label}</p>
            </div>
          ))}
        </div>

        {/* ✅ Latest Booking Section */}
        {latestBooking ? (
          <div style={styles.bookingCard}>
            <h3 style={{ marginBottom: "10px", color: "#1E88E5" }}>
              🧾 Latest Booking
            </h3>
            <p>
              <strong>Temple:</strong> {latestBooking.templeName}
            </p>
            <p>
              <strong>Name:</strong> {latestBooking.name}
            </p>
            <p>
              <strong>Date of Visit:</strong> {latestBooking.date}
            </p>
            <p>
              <strong>Persons:</strong> {latestBooking.persons}
            </p>
            <p>
              <strong>Payment:</strong> {latestBooking.payment}
            </p>
            <button
              style={styles.cancelBtn}
              onClick={() => handleCancelBooking(latestBooking.id)}
            >
              ❌ Cancel Booking
            </button>
          </div>
        ) : (
          <p style={{ color: "#777" }}>
            You haven’t booked any temple visits yet. 🌼
          </p>
        )}

        {/* ✅ All Bookings Section */}
        {bookings.length > 1 && (
          <div style={styles.allBookings}>
            <h3 style={{ color: "#1E88E5" }}>📅 All Bookings</h3>
            {bookings
              .slice()
              .reverse()
              .map((b, i) => (
                <div key={i} style={styles.eachBooking}>
                  <p>
                    <strong>Temple:</strong> {b.templeName}
                  </p>
                  <p>
                    <strong>Date:</strong> {b.date}
                  </p>
                  <p>
                    <strong>Name:</strong> {b.name}
                  </p>
                  <button
                    style={styles.cancelSmallBtn}
                    onClick={() => handleCancelBooking(b.id)}
                  >
                    Cancel
                  </button>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ✅ Styles
const styles = {
  page: {
    background: "linear-gradient(to bottom right, #e3f2fd, #ffffff)",
    minHeight: "100vh",
    paddingTop: "2rem",
    paddingBottom: "2rem",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  heading: {
    color: "#1565C0",
    fontSize: "1.8rem",
    marginBottom: "0.5rem",
  },
  subheading: { color: "#555", marginBottom: "2rem" },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
    gap: "1rem",
    marginBottom: "2rem",
  },
  statCard: {
    backgroundColor: "#E3F2FD",
    borderRadius: "12px",
    padding: "1rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },
  statValue: { fontSize: "1.5rem", fontWeight: "bold", color: "#1565C0" },
  statLabel: { color: "#555" },
  bookingCard: {
    backgroundColor: "#F5F9FF",
    border: "1px solid #D6EAF8",
    borderRadius: "12px",
    padding: "1.5rem",
    marginBottom: "2rem",
    textAlign: "left",
  },
  cancelBtn: {
    backgroundColor: "#E74C3C",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1rem",
    cursor: "pointer",
    marginTop: "1rem",
  },
  cancelSmallBtn: {
    backgroundColor: "#ff6b6b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "0.3rem 0.8rem",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  allBookings: {
    backgroundColor: "#E8F4FD",
    borderRadius: "12px",
    padding: "1rem",
    marginBottom: "2rem",
    textAlign: "left",
  },
  eachBooking: {
    backgroundColor: "#fff",
    padding: "0.8rem",
    borderRadius: "8px",
    marginBottom: "0.8rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
};
