// PassengersScreen — Demo
// List booked passengers for this route (GET /bookings) and mark them picked up (local state).

import React, { useEffect, useState } from "react";
import { getBookings } from "../services/apiClient";

export default function PassengersScreen({ routeId }) {
  const [passengers, setPassengers] = useState([]);
  const [pickedUp, setPickedUp] = useState({}); // bookingId → true (local only)

  // GET /bookings → keep only this route's bookings
  useEffect(() => {
    getBookings().then((all) => setPassengers(all.filter((b) => b.routeId === routeId)));
  }, [routeId]);

  const togglePickup = (id) => setPickedUp((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div>
      <h3>Passengers</h3>
      {passengers.map((b) => (
        <div key={b.id}>
          Seat {b.seatNo} · {b.stop} · {b.time}
          <button onClick={() => togglePickup(b.id)}>
            {pickedUp[b.id] ? "✅ Picked up" : "Mark picked up"}
          </button>
        </div>
      ))}
    </div>
  );
}
