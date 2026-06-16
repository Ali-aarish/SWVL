// MyRouteScreen — Demo
// Show the driver's assigned route (GET /routes/:id) and start the trip (POST /trips).

import React, { useEffect, useState } from "react";
import { getRoute } from "../services/apiClient";
import { startTrip } from "../services/tripService";
import StopCard from "../components/StopCard";
import ActiveTripScreen from "./ActiveTripScreen";
import PassengersScreen from "./PassengersScreen";
import Button from "../components/Button";

export default function MyRouteScreen({ routeId, driverId }) {
  const [route, setRoute] = useState(null);
  const [trip, setTrip] = useState(null); // trip after it starts

  useEffect(() => {
    getRoute(routeId).then(setRoute);
  }, [routeId]);

  // POST /trips → start running this route at its first departure time
  const begin = async () => {
    setTrip(await startTrip({ routeId, driverId, time: route.times[0] }));
  };

  if (!route) return <p>Loading route…</p>;
  if (trip) return <ActiveTripScreen trip={trip} />;

  return (
    <div>
      <h2>{route.name} ({route.city})</h2>
      {route.stops.map((s) => (
        <StopCard key={s} stop={s} />
      ))}
      <Button label="Start Trip" onPress={begin} />
      <PassengersScreen routeId={routeId} />
    </div>
  );
}
