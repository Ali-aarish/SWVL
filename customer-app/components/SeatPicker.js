// SeatPicker — Demo
// Simple buttons to pick a departure time (one seat per time slot here).

import React from "react";

export default function SeatPicker({ times = [], selected, onPick }) {
  return (
    <div>
      {times.map((t) => (
        <button
          key={t}
          onClick={() => onPick(t)}
          style={{
            margin: 4,
            border: selected === t ? "2px solid #e21e26" : "1px solid #ccc",
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
