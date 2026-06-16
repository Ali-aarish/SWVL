// EarningsScreen — Demo
// Simple earnings summary derived from completed trips (GET /trips).

import React, { useEffect, useState } from "react";

export default function EarningsScreen({ fare = 25 }) {
  const [trips, setTrips] = useState([]);

  // GET /trips → demo earnings = completed trips × flat fare (EGP)
  useEffect(() => {
    fetch("http://localhost:5000/api/trips")
      .then((res) => res.json())
      .then(setTrips);
  }, []);

  const completed = trips.filter((t) => t.status === "completed").length;

  return (
    <div>
      <h2>Earnings 💰</h2>
      <p>Completed trips: {completed}</p>
      <p>Total: {completed * fare} EGP</p>
    </div>
  );
}
