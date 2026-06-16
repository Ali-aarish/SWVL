// Sidebar — Demo
import React from "react";

const links = ["Dashboard", "Routes", "Bookings", "Drivers", "Cities"];

// Calls onNavigate(name) so App can swap the active page.
export default function Sidebar({ onNavigate }) {
  return (
    <nav className="sidebar">
      <ul>
        {links.map((name) => (
          <li key={name}>
            <a href={`#${name.toLowerCase()}`} onClick={() => onNavigate(name)}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
