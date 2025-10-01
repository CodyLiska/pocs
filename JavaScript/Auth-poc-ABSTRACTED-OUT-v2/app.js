require("dotenv").config();
const config = require("./config");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const { authLimiter } = require("./utils/rateLimiter");
const connectDB = require("./config/db");

const app = express();

// Connect to database
connectDB();

// Global middleware
app.use(express.json());
app.use(helmet());
app.use(
  cors({
    origin: config.CORS_ORIGIN || "http://localhost:8080",
    credentials: true,
  })
);

// Routes
app.use("/auth", require("./routes/auth"));

// Serve static files from /public
app.use(express.static('public'));

// Global error handler
app.use(require("./middleware/errorHandler"));

module.exports = app;
