// Auth service — Demo (no real auth, demo only)
const BASE_URL = "http://localhost:5000/api";

// Login → {token, user}
export async function login(phone) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  return res.json();
}

// Register → {token, user}
export async function register(name, phone, role) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, role }),
  });
  return res.json();
}
