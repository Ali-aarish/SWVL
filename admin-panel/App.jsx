// Admin Panel — Demo entry point
// Simple sidebar layout that swaps the active page.

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Routes from "./pages/Routes";
import Bookings from "./pages/Bookings";
import Drivers from "./pages/Drivers";
import Cities from "./pages/Cities";

// Map page name → component
const pages = {
  Dashboard,
  Routes,
  Bookings,
  Drivers,
  Cities,
};

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const Page = pages[page];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar onNavigate={setPage} />
      <main style={{ flex: 1, padding: 16 }}>
        <h1>SWVL Admin 🚌</h1>
        <Page />
      </main>
    </div>
  );
}
