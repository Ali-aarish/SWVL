// Trip endpoints — Demo (a driver running a route at a given time)
const express = require("express");
const router = express.Router();
const tripController = require("../controllers/tripController");

// GET   /api/trips         → list trips
// POST  /api/trips         → start a trip on a route
// PATCH /api/trips/:id     → update trip status
router.get("/", tripController.getTrips);
router.post("/", tripController.startTrip);
router.patch("/:id", tripController.updateStatus);

module.exports = router;
