// API client — Demo
// Route + booking lookup helpers for the SWVL driver app.

const BASE_URL = "http://localhost:5000/api";

// Get the assigned route → {id,name,city,fare,stops,times,seats}
export async function getRoute(id) {
  const res = await fetch(`${BASE_URL}/routes/${id}`);
  return res.json();
}

// Get all bookings → [booking] (driver filters by routeId locally)
export async function getBookings() {
  const res = await fetch(`${BASE_URL}/bookings`);
  return res.json();
}
