// Cities page — Demo
// Static list of cities for scaling the network (demo data).

import React from "react";
import DataTable from "../components/DataTable";

const columns = [
  { key: "name", label: "City" },
  { key: "status", label: "Status" },
];

// Demo data — Cairo is live, others are planned for scaling
const cities = [
  { id: 1, name: "Cairo", status: "Live" },
  { id: 2, name: "Alexandria", status: "Planned" },
  { id: 3, name: "Giza", status: "Planned" },
];

export default function Cities() {
  return (
    <div>
      <h1>Cities 🌆</h1>
      <DataTable columns={columns} rows={cities} />
    </div>
  );
}
