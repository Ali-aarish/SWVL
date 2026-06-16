// Trip service — Demo
const BASE_URL = "http://localhost:5000/api";

// Start a trip on a route → POST /trips → {id,routeId,driverId,time,status,location}
export async function startTrip({ routeId, driverId, time }) {
  const res = await fetch(`${BASE_URL}/trips`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ routeId, driverId, time }),
  });
  return res.json();
}

// Update trip status (started → on_route → completed) → PATCH /trips/:id → trip
export async function updateStatus(id, status) {
  const res = await fetch(`${BASE_URL}/trips/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}
