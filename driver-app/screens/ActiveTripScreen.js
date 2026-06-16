// ActiveTripScreen — Demo
// Advance the live trip status started → on_route → completed via PATCH /trips/:id.

import React, { useState } from "react";
import { updateStatus } from "../services/tripService";
import Button from "../components/Button";

const FLOW = { started: "on_route", on_route: "completed", completed: null };

export default function ActiveTripScreen({ trip }) {
  const [status, setStatus] = useState(trip.status || "started");

  // PATCH /trips/:id {status} → move to the next stage in the flow
  const advance = async () => {
    const next = FLOW[status];
    if (!next) return;
    await updateStatus(trip.id, next);
    setStatus(next);
  };

  return (
    <div>
      <h2>Active Trip</h2>
      <p>Route #{trip.routeId} · {trip.time}</p>
      <p>Status: {status}</p>
      <Button label="Next Stage" onPress={advance} disabled={!FLOW[status]} />
    </div>
  );
}
