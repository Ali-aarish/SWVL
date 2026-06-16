// Route (bus routes) endpoints — Demo
const express = require("express");
const router = express.Router();
const routeController = require("../controllers/routeController");

// GET  /api/routes        → list bus routes
// GET  /api/routes/:id    → one route with stops & trips
// POST /api/routes        → create a new route
router.get("/", routeController.getRoutes);
router.get("/:id", routeController.getRoute);
router.post("/", routeController.addRoute);

module.exports = router;
