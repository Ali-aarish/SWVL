// Driver App — Demo entry point
// Renders the MyRouteScreen for the driver's assigned route.

import React from "react";
import MyRouteScreen from "./screens/MyRouteScreen";

export default function App() {
  return (
    <div>
      <header>
        <h1>SWVL Driver 🚌</h1>
      </header>
      <MyRouteScreen routeId={1} driverId={1} />
    </div>
  );
}
