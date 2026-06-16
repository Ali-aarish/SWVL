// API client — Demo
// Route lookup helpers for the SWVL backend.

const BASE_URL = "http://localhost:5000/api";

// Search routes, optionally filtered by from/to stops → [route]
export async function searchRoutes(from = "", to = "") {
  const res = await fetch(`${BASE_URL}/routes?from=${from}&to=${to}`);
  return res.json();
}

// Get a single route by id → {id,name,city,fare,stops,times,seats}
export async function getRoute(id) {
  const res = await fetch(`${BASE_URL}/routes/${id}`);
  return res.json();
}
