// Dashboard page — Demo
// High-level stats: total routes, bookings and trips.

import React, { useEffect, useState } from "react";
import { getRoutes, getBookings } from "../services/apiClient";

export default function Dashboard() {
  const [routes, setRoutes] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    getRoutes().then(setRoutes);
    getBookings().then(setBookings);
    fetch("http://localhost:5000/api/trips").then((r) => r.json()).then(setTrips);
  }, []);

  return (
    <div>
      <h1>Dashboard 📊</h1>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Routes</h3>
          <p>{routes.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p>{bookings.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Trips</h3>
          <p>{trips.length}</p>
        </div>
      </div>
    </div>
  );
}
