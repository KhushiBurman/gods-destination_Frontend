const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function searchTemples(query) {
  const res = await fetch(`${BASE_URL}/temples?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data.temples || [];
}

export async function getTemple(id) {
  const res = await fetch(`${BASE_URL}/temples/${id}`);
  const data = await res.json();
  return data.temple;
}

export async function generateItinerary(templeIds, startLocation = null) {
  const res = await fetch(`${BASE_URL}/itinerary/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ templeIds, startLocation }),
  });
  const data = await res.json();
  return data;
}
