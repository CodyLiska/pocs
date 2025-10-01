const rateLimit = require("express-rate-limit");

// Shared auth rate limiter: 100 requests per 15 minutes
exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    success: false,
    message: "Too many requests, please try again later",
  },
});
