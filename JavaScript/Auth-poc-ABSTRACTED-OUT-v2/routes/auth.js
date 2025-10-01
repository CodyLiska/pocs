const express = require("express");
const { signup, login } = require("../controllers/authController");
const { authLimiter } = require("../utils/rateLimiter");

const router = express.Router();

// @route   POST /signup
// @access  Public (with rate limiting)
router.post("/signup", authLimiter, signup);

// @route   POST /login
// @access  Public (with rate limiting)
router.post("/login", authLimiter, login);

module.exports = router;
