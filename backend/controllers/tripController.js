// Trip controller — Demo (in-memory sample data)

let trips = [];

// GET /api/trips
exports.getTrips = (req, res) => {
  res.json(trips);
};

// POST /api/trips  (driver starts a route)
exports.startTrip = (req, res) => {
  const { routeId, driverId, time } = req.body;
  const trip = {
    id: trips.length + 1,
    routeId,
    driverId,
    time,
    status: "started", // started → on_route → completed
    location: { lat: 30.0444, lng: 31.2357 }, // demo (Cairo)
  };
  trips.push(trip);
  res.status(201).json(trip);
};

// PATCH /api/trips/:id  (update status / location)
exports.updateStatus = (req, res) => {
  const trip = trips.find((t) => t.id === Number(req.params.id));
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  if (req.body.status) trip.status = req.body.status;
  if (req.body.location) trip.location = req.body.location;
  res.json(trip);
};
