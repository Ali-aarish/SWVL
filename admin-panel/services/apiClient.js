// API client — Demo
// Route + booking lookup helpers for the SWVL admin panel.

const BASE_URL = "http://localhost:5000/api";

// List all routes → [route]
export async function getRoutes() {
  const res = await fetch(`${BASE_URL}/routes`);
  return res.json();
}

// List all bookings → [booking]
export async function getBookings() {
  const res = await fetch(`${BASE_URL}/bookings`);
  return res.json();
}
