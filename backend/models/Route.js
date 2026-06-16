// Route model — Demo
// Example shape of a bus route (fixed path with stops).

const RouteSchema = {
  id: "Number — unique id",
  name: "String — e.g. 'Maadi → Downtown'",
  city: "String — city the route runs in",
  fare: "Number — price per seat",
  stops: "Array — ordered list of stop names",
  times: "Array — daily departure times",
  seats: "Number — total seats on the bus",
};

module.exports = RouteSchema;
