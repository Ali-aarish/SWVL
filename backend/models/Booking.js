// Booking model — Demo
// Example shape of a seat booking.

const BookingSchema = {
  id: "Number — unique id",
  routeId: "Number — which route",
  passengerId: "Number — who booked",
  stop: "String — pickup stop",
  time: "String — trip departure time",
  seatNo: "Number — reserved seat number",
  fare: "Number — price paid",
  paymentType: "String — card / wallet / cash",
  status: "String — confirmed / cancelled",
};

module.exports = BookingSchema;
