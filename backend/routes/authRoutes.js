// Auth endpoints — Demo
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// POST /api/auth/login     → demo login
// POST /api/auth/register  → demo register
router.post("/login", authController.login);
router.post("/register", authController.register);

module.exports = router;
