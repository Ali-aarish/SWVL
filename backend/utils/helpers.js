// Helpers — Demo
// Small reusable helper functions.

// Count how many seats are left on a route given its bookings
function seatsLeft(route, bookingsForTrip = []) {
  return Math.max(0, (route.seats || 14) - bookingsForTrip.length);
}

// Very rough demo route "optimization": sort stops alphabetically.
// (Real route optimization would use distance/traffic data.)
function optimizeStops(stops = []) {
  return [...stops].sort();
}

module.exports = { seatsLeft, optimizeStops };
