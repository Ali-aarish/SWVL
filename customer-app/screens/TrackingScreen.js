// TrackingScreen — Demo
// After booking, show seat info and the live bus trip status + demo location.

import React, { useEffect, useState } from "react";
import { trackTrip } from "../services/bookingService";

export default function TrackingScreen({ booking }) {
  const [trip, setTrip] = useState(null);

  // GET /trips → [trip]; pick the one running our route.
  useEffect(() => {
    trackTrip().then((trips) =>
      setTrip(trips.find((t) => t.routeId === booking.routeId) || trips[0])
    );
  }, [booking.routeId]);

  return (
    <div>
      <h3>Booking confirmed ✅</h3>
      <p>Seat {booking.seatNo} · {booking.stop} · {booking.time}</p>
      <p>Status: {booking.status} · Fare {booking.fare} EGP</p>
      <h4>Your bus</h4>
      {trip ? <p>🚌 {trip.status} · 📍 {trip.location}</p> : <p>Waiting for bus…</p>}
    </div>
  );
}
