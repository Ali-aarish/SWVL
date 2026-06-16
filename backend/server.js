// SWVL Backend — Demo server
// Starter/demo code showing how the backend is wired up.

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const routeRoutes = require("./routes/routeRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const tripRoutes = require("./routes/tripRoutes");

const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "SWVL backend is running 🚌" });
});

// API endpoints
app.use("/api/auth", authRoutes);
app.use("/api/routes", routeRoutes);     // bus routes & stops
app.use("/api/bookings", bookingRoutes); // seat bookings
app.use("/api/trips", tripRoutes);       // driver trips

// Error handler (after routes)
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SWVL backend running on port ${PORT}`);
});

module.exports = app;
