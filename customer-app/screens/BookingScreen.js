// BookingScreen — Demo
// Pick a stop + departure time on a route, then go to payment to book a seat.

import React, { useState } from "react";
import SeatPicker from "../components/SeatPicker";
import PaymentScreen from "./PaymentScreen";
import Button from "../components/Button";

export default function BookingScreen({ route, onBack }) {
  const [stop, setStop] = useState(route.stops[0]);
  const [time, setTime] = useState(route.times[0]);
  const [pay, setPay] = useState(false); // show payment step

  if (pay) {
    return <PaymentScreen route={route} stop={stop} time={time} onBack={() => setPay(false)} />;
  }

  return (
    <div>
      <Button label="← Back" onPress={onBack} />
      <h2>{route.name}</h2>
      <p>Boarding stop:</p>
      <select value={stop} onChange={(e) => setStop(e.target.value)}>
        {route.stops.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <p>Departure time:</p>
      <SeatPicker times={route.times} selected={time} onPick={setTime} />
      <p>Fare: {route.fare} EGP</p>
      <Button label="Continue to Payment" onPress={() => setPay(true)} />
    </div>
  );
}
