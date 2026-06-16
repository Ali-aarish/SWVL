// StopCard — Demo
// One stop on the route with how many passengers board there.

import React from "react";

export default function StopCard({ stop, count = 0 }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 8, borderRadius: 6 }}>
      <strong>{stop}</strong>
      <span> · {count} boarding</span>
    </div>
  );
}
