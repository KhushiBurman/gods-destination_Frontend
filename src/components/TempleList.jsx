import React from "react";
import { useNavigate } from "react-router-dom";

import tirupatiImg from "../assets/tirupati.jpg";
import kedarnathImg from "../assets/kedarnath.jpg";
import rameshwaramImg from "../assets/rameshwaram.jpg";
import dwarkaImg from "../assets/dwarka.jpg";
import ayodhyaImg from "../assets/ayodhya.jpg";
import vaishnodeviImg from "../assets/vaishnodevi.jpg";
import konarkImg from "../assets/konark.jpg";
import trimbakImg from "../assets/trimbak.jpg";
import goldentempleImg from "../assets/goldentemple.jpg";

const temples = [
  {
    name: "Tirupati Balaji",
    state: "Andhra Pradesh",
    deity: "Lord Venkateswara",
    description:
      "Tirupati Balaji, also known as the Venkateswara Temple, is one of India’s most sacred and visited temples.",
    image: tirupatiImg,
    opening_hours: "4:00 AM – 9:30 PM",
    seasonal_tags: ["Winter", "Pilgrimage", "Family Friendly"],
    festivals: [
      { name: "Brahmotsavam", date: "September–October" },
      { name: "Vaikuntha Ekadashi", date: "December–January" },
      { name: "Rathasapthami", date: "February" },
    ],
  },
  {
    name: "Kedarnath Temple",
    state: "Uttarakhand",
    deity: "Lord Shiva",
    description:
      "Kedarnath Temple, nestled in the Himalayas, is one of the twelve Jyotirlingas dedicated to Lord Shiva.",
    image: kedarnathImg,
    opening_hours: "6:00 AM – 7:00 PM",
    seasonal_tags: ["Summer", "Mountain", "Spiritual"],
    festivals: [
      { name: "Maha Shivratri", date: "February–March" },
      { name: "Badri-Kedar Utsav", date: "June" },
    ],
  },
  {
    name: "Rameshwaram Temple",
    state: "Tamil Nadu",
    deity: "Lord Shiva",
    description:
      "Ramanathaswamy Temple in Rameshwaram is known for its architectural brilliance and spiritual significance.",
    image: rameshwaramImg,
    opening_hours: "5:00 AM – 1:00 PM, 3:00 PM – 9:00 PM",
    seasonal_tags: ["All Seasons", "Seaside", "Jyotirlinga"],
    festivals: [
      { name: "Rama Navami", date: "March–April" },
      { name: "Mahashivratri", date: "February" },
    ],
  },
  {
    name: "Dwarkadhish Temple",
    state: "Gujarat",
    deity: "Lord Krishna",
    description:
      "Dwarkadhish Temple is one of the Char Dhams, symbolizing the western pillar of India’s spiritual geography.",
    image: dwarkaImg,
    opening_hours: "6:30 AM – 1:00 PM, 5:00 PM – 9:30 PM",
    seasonal_tags: ["Winter", "Coastal", "Krishna Devotees"],
    festivals: [
      { name: "Janmashtami", date: "August" },
      { name: "Holi", date: "March" },
      { name: "Diwali", date: "November" },
    ],
  },
  {
    name: "Ayodhya Ram Mandir",
    state: "Uttar Pradesh",
    deity: "Lord Rama",
    description:
      "The grand Ayodhya Ram Mandir stands as a symbol of devotion and faith, dedicated to Lord Rama in his birthplace.",
    image: ayodhyaImg,
    opening_hours: "6:00 AM – 9:00 PM",
    seasonal_tags: ["All Seasons", "Festive", "Cultural"],
    festivals: [
      { name: "Ram Navami", date: "March–April" },
      { name: "Diwali", date: "October–November" },
    ],
  },
  {
    name: "Vaishno Devi Temple",
    state: "Jammu & Kashmir",
    deity: "Goddess Vaishno Devi",
    description:
      "Vaishno Devi Temple, located in the Trikuta Mountains, is one of India’s most visited pilgrimage destinations.",
    image: vaishnodeviImg,
    opening_hours: "24 Hours",
    seasonal_tags: ["Winter", "Mountain", "Pilgrimage"],
    festivals: [
      { name: "Navratri", date: "March–April, September–October" },
      { name: "Diwali", date: "October–November" },
    ],
  },
  {
    name: "Konark Sun Temple",
    state: "Odisha",
    deity: "Surya (Sun God)",
    description:
      "Konark Sun Temple, a UNESCO World Heritage Site, is a 13th-century architectural marvel shaped like a chariot.",
    image: konarkImg,
    opening_hours: "6:00 AM – 8:00 PM",
    seasonal_tags: ["Winter", "Heritage", "Architecture"],
    festivals: [
      { name: "Konark Dance Festival", date: "December" },
      { name: "Makar Sankranti", date: "January" },
    ],
  },
  {
    name: "Trimbakeshwar Temple",
    state: "Maharashtra",
    deity: "Lord Shiva",
    description:
      "Trimbakeshwar Temple is one of the twelve Jyotirlingas of Lord Shiva, located near Nashik and known for its sacred origins.",
    image: trimbakImg,
    opening_hours: "5:30 AM – 9:00 PM",
    seasonal_tags: ["All Seasons", "Spiritual", "Jyotirlinga"],
    festivals: [
      { name: "Maha Shivratri", date: "February–March" },
      { name: "Shravan Month", date: "July–August" },
    ],
  },
  {
    name: "Golden Temple",
    state: "Punjab",
    deity: "Guru Granth Sahib",
    description:
      "The Golden Temple, also known as Harmandir Sahib, is the holiest shrine in Sikhism, located in Amritsar. Its shimmering golden architecture and serene surroundings attract millions of devotees each year.",
    image: goldentempleImg,
    opening_hours: "4:00 AM – 11:00 PM",
    seasonal_tags: ["All Seasons", "Spiritual", "Sikh Pilgrimage"],
    festivals: [
      { name: "Gurpurab", date: "November" },
      { name: "Baisakhi", date: "April" },
    ],
  },
];

export default function TempleList() {
  const navigate = useNavigate();

  const handleViewDetails = (temple) => {
    navigate(`/temple/${temple.name}`, { state: { temple } });
  };

  return (
    <div
      style={{
        padding: "2rem",
        background: "linear-gradient(to bottom right, #e6f0ff, #ffffff)",
        minHeight: "100vh",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#0d47a1",
          fontWeight: "700",
          marginBottom: "2rem",
        }}
      >
        Explore India’s Sacred Temples
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {temples.map((temple, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={temple.image}
              alt={temple.name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "1rem" }}>
              <h3 style={{ color: "#0d47a1" }}>{temple.name}</h3>
              <p style={{ color: "#1565c0" }}>📍 {temple.state}</p>
              <p style={{ color: "#444" }}>{temple.deity}</p>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>
                {temple.description.slice(0, 80)}...
              </p>
              <button
                onClick={() => handleViewDetails(temple)}
                style={{
                  marginTop: "0.8rem",
                  backgroundColor: "#0d47a1",
                  color: "white",
                  border: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
