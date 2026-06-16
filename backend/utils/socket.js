// Socket util — Demo
// Placeholder for real-time bus tracking (e.g. Socket.IO).
// In the demo it just logs events instead of pushing live updates.

function emitBusLocation(tripId, location) {
  console.log(`📍 (demo) Trip ${tripId} bus at`, location);
  // Real app: io.to(tripId).emit("busLocation", location);
}

module.exports = { emitBusLocation };
