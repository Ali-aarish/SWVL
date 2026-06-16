// RoutesScreen — Demo
// Search bus routes by from/to stops via GET /routes and list the results.

import React, { useState, useEffect } from "react";
import { searchRoutes } from "../services/apiClient";
import RouteCard from "../components/RouteCard";
import BookingScreen from "./BookingScreen";
import Button from "../components/Button";

export default function RoutesScreen() {
  const [from, setFrom] = useState("Maadi");
  const [to, setTo] = useState("Downtown");
  const [routes, setRoutes] = useState([]);
  const [selected, setSelected] = useState(null); // route being booked

  // GET /routes?from=&to= → [route]
  const search = async () => {
    setRoutes(await searchRoutes(from, to));
  };

  useEffect(() => {
    search();
  }, []);

  if (selected) return <BookingScreen route={selected} onBack={() => setSelected(null)} />;

  return (
    <div>
      <h2>Find a bus (Cairo)</h2>
      <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="From" />
      <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="To" />
      <Button label="Search" onPress={search} />
      {routes.map((r) => (
        <RouteCard key={r.id} route={r} onSelect={setSelected} />
      ))}
    </div>
  );
}
