// src/components/Itinerary.jsx
import React from "react";

export default function Itinerary({ temple, itinerary }) {
  if (!temple) {
    return (
      <div style={{ padding: "1rem", background: "#fafafa", borderRadius: "10px" }}>
        <h3>🕉️ Temple Trip Planner</h3>
        <p>Select a temple to view your personalized itinerary.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem", background: "#fffbe6", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      <h2>📍 Itinerary for {temple.name}</h2>
      <p><strong>Location:</strong> {temple.location}</p>
      <p><strong>Best Season:</strong> {temple.bestSeason}</p>
      <hr />
      <pre style={{ whiteSpace: "pre-wrap", lineHeight: "1.5" }}>{itinerary}</pre>
    </div>
  );
}
