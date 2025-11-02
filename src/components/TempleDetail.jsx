import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function TempleDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.temple) {
    return <h2 style={{ textAlign: "center", marginTop: "2rem" }}>Temple details not found.</h2>;
  }

  const { temple } = state;

  // ✅ Normalize festival data — handle both array and string formats
  const festivals = Array.isArray(temple.festivals)
    ? temple.festivals
    : typeof temple.festivals === "string" && temple.festivals.trim() !== ""
    ? temple.festivals.split(",").map((f) => ({ name: f.trim() }))
    : [];

  return (
    <div
      className="temple-detail card"
      style={{
        marginTop: 30,
        padding: 24,
        borderRadius: 14,
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        maxWidth: 900,
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      {/* Header Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h2 style={{ color: "#0d47a1", marginBottom: "4px" }}>{temple.name}</h2>
          <div className="small" style={{ color: "#1565c0" }}>
            {temple.state} {temple.deity ? `• ${temple.deity}` : ""}
          </div>
        </div>

        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "6px 14px",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          ⬅ Back
        </button>
      </div>

      {/* Image Section */}
      {temple.image && (
        <img
          src={temple.image}
          alt={temple.name}
          style={{
            width: "100%",
            height: "320px",
            objectFit: "cover",
            borderRadius: "10px",
            marginTop: "16px",
          }}
        />
      )}

      {/* Description */}
      {temple.description && (
        <p style={{ marginTop: 14, lineHeight: 1.6, color: "#444" }}>{temple.description}</p>
      )}

      {/* Opening Hours */}
      {temple.opening_hours && (
        <div className="small" style={{ marginTop: 10, color: "#333" }}>
          <strong>🕒 Opening Hours:</strong> {temple.opening_hours}
        </div>
      )}

      {/* Seasonal Tags */}
      {temple.seasonal_tags && temple.seasonal_tags.length > 0 && (
        <div style={{ marginTop: 10 }}>
          <strong>🌸 Seasonal Tags:</strong>{" "}
          <span style={{ color: "#1565c0" }}>{temple.seasonal_tags.join(", ")}</span>
        </div>
      )}

      {/* Festivals */}
      <div style={{ marginTop: 16 }}>
        <strong>🎉 Festivals:</strong>
        <ul style={{ marginTop: 6, marginLeft: 20, color: "#333" }}>
          {festivals.length > 0 ? (
            festivals.map((f, i) => (
              <li key={i} style={{ marginBottom: "4px" }}>
                {f.name}
                {f.date ? ` — ${f.date}` : ""}
                {f.recurrence ? ` (${f.recurrence})` : ""}
              </li>
            ))
          ) : (
            <li className="small" style={{ color: "#777" }}>
              No festival data available
            </li>
          )}
        </ul>
      </div>

      {/* Booking Button */}
      <div style={{ marginTop: 24, textAlign: "center" }}>
        <button
          onClick={() => navigate(`/booking/${temple.name}`, { state: { temple } })}
          style={{
            background: "#0d47a1",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 22px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "bold",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#1565c0")}
          onMouseOut={(e) => (e.target.style.background = "#0d47a1")}
        >
          🛕 Book This Temple
        </button>
      </div>
    </div>
  );
}
