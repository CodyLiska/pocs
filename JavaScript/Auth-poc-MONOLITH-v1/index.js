require("dotenv").config();
const express = require("express");
const bcrypt = require("bcrypt");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const asyncHandler = require("express-async-handler");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const app = express();
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("Missing JWT_SECRET");

const allowedEmails = new Set(
  (process.env.ALLOWED_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
);

// —— Middleware —————————————————————————————————
app.use(express.json());
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:8080",
    credentials: true,
  })
);

// Auth Rate Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: "Too many login attempts, please try again later",
  },
});

// —— Database ——————————————————————————————————
mongoose
  .connect(process.env.MONGODB_URI, {
    //serverSelectionTimeoutMS: 5000,
  })
  .then(() => console.log("Connected to MongoDB!"))
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err.message);
    process.exit(1);
  });

// —— User Model ———————————————————————————————
const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, required: true, lowercase: true },
    hash: { type: String, required: true },
  },
  { timestamps: true }
);
const User = mongoose.model("User", userSchema);

// —— Routes ————————————————————————————————————

// SIGNUP
app.post(
  "/signup",
  authLimiter,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    // Check Allowed Emails DB
    if (!allowedEmails.has(email.toLowerCase())) {
      return res.status(403).json({
        success: false,
        message: "Sign-up not permitted for this email",
      });
    }
    if (!email || !password || password.length < 6) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ email, hash });

    // If you want to return the user ID, you can do so like this:
    // return res
    //   .status(201)
    //   .json({ success: true, message: "User created", userId: user._id });

    // If you want to return the user object, you can do so like this, picking only the fields you want to expose:
    // However, be careful not to expose sensitive information like the password hash.
    const payload = {
      _id: user._id,
      email: user.email,
      // hash: user.hash,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return res.status(201).json({
      success: true,
      message: "User created",
      user: payload,
    });
  })
);

// LOGIN Route
app.post(
  "/login",
  authLimiter,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // 1) Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Login failed: user not found" });
    }

    // 2) Compare password
    const ok = await bcrypt.compare(password, user.hash);
    if (!ok) {
      return res
        .status(401)
        .json({ success: false, message: "Login failed: wrong password" });
    }

    // 3) All good! Sign token _after_ we've verified the password
    const token = jwt.sign({ sub: user._id }, JWT_SECRET, {
      expiresIn: "1h",
    });

    // 4) Send the single success response
    return res.json({
      success: true,
      message: "Logged in successfully",
      token,
    });
  })
);

// JWT Middleware
function requireJwt(req, res, next) {
  const auth = req.headers.authorization?.split(" ")[1];
  if (!auth) {
    return res
      .status(401)
      .json({ success: false, message: "Missing Authorization token" });
  }
  try {
    const payload = jwt.verify(auth, JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
}

app.get("/api/data", requireJwt, (req, res) => {
  res.json({ success: true, data: `Secret data for user ${req.userId}` });
});

// —— Global Error Handler —————————————————————————
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(err.status || 500)
    .json({ success: false, message: err.message || "Internal Server Error" });
});

// —— Start Server ——————————————————————————————
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
