// Route service — Demo
const BASE_URL = "http://localhost:5000/api";

// Create a route → POST /routes {name,city,fare,stops,times} → route
export async function createRoute({ name, city, fare, stops, times }) {
  const res = await fetch(`${BASE_URL}/routes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, city, fare, stops, times }),
  });
  return res.json();
}

// Get a single route → GET /routes/:id → route
export async function getRoute(id) {
  const res = await fetch(`${BASE_URL}/routes/${id}`);
  return res.json();
}
