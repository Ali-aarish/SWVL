// PaymentScreen — Demo
// Show the fare, pick card/wallet/cash, then confirm the booking via POST /bookings.

import React, { useState } from "react";
import { bookSeat } from "../services/bookingService";
import TrackingScreen from "./TrackingScreen";
import Button from "../components/Button";

export default function PaymentScreen({ route, stop, time, onBack }) {
  const [paymentType, setPaymentType] = useState("card");
  const [booking, setBooking] = useState(null); // confirmed booking

  // POST /bookings → {id,routeId,stop,time,fare,seatNo,status}
  const confirm = async () => {
    setBooking(await bookSeat({ routeId: route.id, stop, time, fare: route.fare, paymentType }));
  };

  if (booking) return <TrackingScreen booking={booking} />;

  return (
    <div>
      <Button label="← Back" onPress={onBack} />
      <h3>Payment</h3>
      <p>Amount due: {route.fare} EGP</p>
      <select value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
        <option value="card">Card</option>
        <option value="wallet">Wallet</option>
        <option value="cash">Cash</option>
      </select>
      <Button label="Confirm Booking" onPress={confirm} />
    </div>
  );
}
