// Routes page — Demo
// List routes via GET /routes and create a new one via POST /routes.

import React, { useEffect, useState } from "react";
import { getRoutes } from "../services/apiClient";
import { createRoute } from "../services/routeService";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Route" },
  { key: "city", label: "City" },
  { key: "fare", label: "Fare (EGP)" },
];

export default function Routes() {
  const [routes, setRoutes] = useState([]);
  const [name, setName] = useState("Maadi → Downtown");

  useEffect(() => {
    getRoutes().then(setRoutes);
  }, []);

  // POST /routes with demo stops/times, then refresh the list
  const add = async () => {
    await createRoute({
      name,
      city: "Cairo",
      fare: 20,
      stops: ["Maadi", "Downtown"],
      times: ["08:00", "09:00"],
    });
    getRoutes().then(setRoutes);
  };

  return (
    <div>
      <h1>Routes</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Route name" />
      <button onClick={add}>Add Route</button>
      <DataTable columns={columns} rows={routes} />
    </div>
  );
}
