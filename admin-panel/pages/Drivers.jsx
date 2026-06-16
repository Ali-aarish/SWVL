// Drivers page — Demo
// Static list of drivers and the route they are assigned to (demo data).

import React from "react";
import DataTable from "../components/DataTable";

const columns = [
  { key: "name", label: "Driver" },
  { key: "route", label: "Assigned Route" },
  { key: "status", label: "Status" },
];

// Demo data — drivers running Cairo routes
const drivers = [
  { id: 1, name: "Ahmed Hassan", route: "Maadi → Downtown", status: "On route" },
  { id: 2, name: "Mona Saeed", route: "Nasr City → Zamalek", status: "Idle" },
  { id: 3, name: "Khaled Farouk", route: "6th October → Dokki", status: "On route" },
];

export default function Drivers() {
  return (
    <div>
      <h1>Drivers 🧑‍✈️</h1>
      <DataTable columns={columns} rows={drivers} />
    </div>
  );
}
