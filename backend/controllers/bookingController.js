// Booking controller — Demo (in-memory sample data)

let bookings = [];

// GET /api/bookings
exports.getBookings = (req, res) => {
  res.json(bookings);
};

// POST /api/bookings  (reserve a seat)
exports.createBooking = (req, res) => {
  const { routeId, stop, time, fare, paymentType } = req.body;
  const newBooking = {
    id: bookings.length + 1,
    routeId,
    stop,         // where the passenger gets on
    time,         // which trip time
    fare,
    paymentType,  // "card" | "wallet" | "cash"
    seatNo: bookings.length + 1, // demo seat number
    status: "confirmed",
  };
  bookings.push(newBooking);
  res.status(201).json(newBooking);
};
