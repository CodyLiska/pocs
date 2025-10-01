const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const { SALT_ROUNDS, JWT_SECRET, ALLOWED_EMAILS } = require("../config");

if (!JWT_SECRET) throw new Error("Missing JWT_SECRET");

const allowedSet = new Set(ALLOWED_EMAILS);

// @desc    Register a new user
// @route   POST /signup
// @access  Public (with email whitelist)
exports.signup = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Check email whitelist
  if (!allowedSet.has(email.toLowerCase())) {
    return res.status(403).json({
      success: false,
      message: "Sign-up not permitted for this email",
    });
  }

  // Basic validation
  if (!email || !password || password.length < 6) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid email or password" });
  }

  try {
    // Hash password and create user
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ email, hash });

    const payload = {
      _id: user._id,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return res.status(201).json({
      success: true,
      message: "User created",
      user: payload,
    });
  } catch (err) {
    console.error("Signup error creating user: ", err);

    // Duplicate email error check
    if (err.code === 11000) {
      console.error("Duplicate email found:", err.keyValue);
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }
    return next(err);
  }
});

// @desc    Authenticate user and get token
// @route   POST /login
// @access  Public (with rate limiting)
exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    return res
      .status(401)
      .json({ success: false, message: "Login failed: user not found" });
  }

  // Check password
  const isMatch = await bcrypt.compare(password, user.hash);
  if (!isMatch) {
    return res
      .status(401)
      .json({ success: false, message: "Login failed: wrong password" });
  }

  // Sign JWT
  const token = jwt.sign({ sub: user._id }, JWT_SECRET, { expiresIn: "1h" });

  return res.json({
    success: true,
    message: "Logged in successfully",
    token,
  });
});
