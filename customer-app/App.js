// Customer App — Demo entry point
// Renders the RoutesScreen where riders search bus routes.

import React from "react";
import RoutesScreen from "./screens/RoutesScreen";

export default function App() {
  return (
    <div>
      <header>
        <h1>SWVL 🚌</h1>
      </header>
      <RoutesScreen />
    </div>
  );
}
