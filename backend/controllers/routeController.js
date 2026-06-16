// Route controller — Demo (in-memory sample data, no database)

let routes = [
  {
    id: 1,
    name: "Maadi → Downtown",
    city: "Cairo",
    fare: 25,
    stops: ["Maadi", "Sayeda Zeinab", "Tahrir", "Downtown"],
    times: ["08:00", "09:00", "10:00"],
    seats: 14,
  },
  {
    id: 2,
    name: "Nasr City → 6th October",
    city: "Cairo",
    fare: 35,
    stops: ["Nasr City", "Dokki", "Mohandessin", "6th October"],
    times: ["08:30", "09:30"],
    seats: 14,
  },
];

// GET /api/routes  (optionally filter by ?from= &to=)
exports.getRoutes = (req, res) => {
  const { from, to } = req.query;
  let result = routes;
  if (from) result = result.filter((r) => r.stops.includes(from));
  if (to) result = result.filter((r) => r.stops.includes(to));
  res.json(result);
};

// GET /api/routes/:id
exports.getRoute = (req, res) => {
  const r = routes.find((x) => x.id === Number(req.params.id));
  if (!r) return res.status(404).json({ message: "Route not found" });
  res.json(r);
};

// POST /api/routes
exports.addRoute = (req, res) => {
  const { name, city, fare, stops, times } = req.body;
  const newRoute = {
    id: routes.length + 1,
    name,
    city,
    fare,
    stops: stops || [],
    times: times || [],
    seats: 14,
  };
  routes.push(newRoute);
  res.status(201).json(newRoute);
};
