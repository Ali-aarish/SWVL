// Trip model — Demo
// Example shape of a trip (a driver running a route at a time).

const TripSchema = {
  id: "Number — unique id",
  routeId: "Number — route being driven",
  driverId: "Number — driver running it",
  time: "String — departure time",
  status: "String — started / on_route / completed",
  location: "Object — { lat, lng } current bus position",
};

module.exports = TripSchema;
