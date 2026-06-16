// Booking service — Demo
const BASE_URL = "http://localhost:5000/api";

// Book a seat → POST /bookings → {id,routeId,stop,time,fare,seatNo,status}
export async function bookSeat({ routeId, stop, time, fare, paymentType }) {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ routeId, stop, time, fare, paymentType }),
  });
  return res.json();
}

// Track running trips → GET /trips → [trip]
export async function trackTrip() {
  const res = await fetch(`${BASE_URL}/trips`);
  return res.json();
}
