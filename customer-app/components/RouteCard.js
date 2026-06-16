// RouteCard — Demo
// Shows a bus route: name, stops, fare (EGP) and departure times.

import React from "react";

export default function RouteCard({ route, onSelect }) {
  return (
    <div
      style={{ border: "1px solid #ccc", padding: 10, borderRadius: 6 }}
      onClick={() => onSelect && onSelect(route)}
    >
      <h4>{route.name}</h4>
      <p>Stops: {route.stops.join(" → ")}</p>
      <p>Times: {route.times.join(", ")}</p>
      <p>Fare: {route.fare} EGP</p>
    </div>
  );
}
