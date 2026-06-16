// Bookings page — Demo
// Lists all seat bookings via GET /bookings.

import React, { useEffect, useState } from "react";
import { getBookings } from "../services/apiClient";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "Booking" },
  { key: "routeId", label: "Route" },
  { key: "stop", label: "Stop" },
  { key: "time", label: "Time" },
  { key: "seatNo", label: "Seat" },
  { key: "fare", label: "Fare (EGP)" },
  { key: "status", label: "Status" },
];

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getBookings().then(setBookings);
  }, []);

  return (
    <div>
      <h1>Bookings</h1>
      <DataTable columns={columns} rows={bookings} />
    </div>
  );
}
