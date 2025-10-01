// PHASE 4
require("dotenv").config();

// PHASE 1
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
app.use(bodyParser.json());

// PHASE 2
const bcrypt = require("bcrypt");
const SALT_ROUNDS = 10;

// PHASE 3
const fs = require("fs");
const DATA_FILE = "./users.json";

// In-memory user store
// Used in Phases 1 & 2 only
// **REMOVED IN PHASE 3 for user.json file**
// const users = [];

// Load users from file
// Used in Phases 1 - 3
// **REMOVED IN PHASE 4 for mongodb**
// function loadUsers() {
//   try { return JSON.parse(fs.readFileSync(DATA_FILE)); }
//   catch { return []; }
// }
// function saveUsers(users) {
//   fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
// }

// let users = loadUsers();

// Signup: hash before storing
// Used in Phases 1 - 3
// **REMOVED IN PHASE 4 for mongoose**
// app.post("/signup", async (req, res) => {
//   const { username, password } = req.body;
//   const hash = await bcrypt.hash(password, SALT_ROUNDS);
//   users.push({ username, hash });
//   New in Phase 3
//   saveUsers(users);
//   console.log("Stored hash for", username, ":", hash);
//   res.send("Signed up with hash!");
// });

// Login: compare hash
// app.post("/login", async (req, res) => {
//   const { username, password } = req.body;
//   const user = users.find((u) => u.username === username);
//   if (!user) return res.send("Login failed");
//   const ok = await bcrypt.compare(password, user.hash);
//   console.log(`Login ${ok ? "OK" : "FAIL"} for`, username);
//   res.send(ok ? "Logged in!" : "Login failed");
// });

// PHASE 4 MongoDB & Mongoose
const mongoose = require("mongoose");
mongoose
  .connect(process.env.MONGODB_URI, {
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => console.log("Connected to MongoDB!"))
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err.message);
    process.exit(1);
  });

// USER Schema
// **NEW IN PHASE 4**
const userSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true, required: true },
    hash: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// PHASE 6 JWT Authentication
// **NEW IN PHASE 6**
const jwt = require("jsonwebtoken");
const JWT_SECRET = "your_jwt_secret";

// In login route, when ok === true:
const token = jwt.sign({ sub: user._id }, JWT_SECRET, { expiresIn: "1h" });
res.json({ token });

// Signup **NEW IN PHASE 4**
// app.post("/signup", async (req, res) => {
//   const { username, password } = req.body;
//   const hash = await bcrypt.hash(password, SALT_ROUNDS);
//   try {
//     await User.create({ username, hash });
//     res.send("User saved to MongoDB!");
//   } catch (err) {
//     res.status(400).send("Error: " + err.message);
//   }
// });

// Login **NEW IN PHASE 4**
// app.post("/login", async (req, res) => {
//   const { username, password } = req.body;
//   const user = await User.findOne({ username });
//   if (!user) return res.send("Login failed");
//   const ok = await bcrypt.compare(password, user.hash);
//   res.send(ok ? "Logged in via DB!" : "Login failed");
// });

// Test Endpoint to check if MongoDB is reachable **NEW IN PHASE 4**
// app.get("/ping-db", async (req, res) => {
//   try {
//     // Runs a simple command against the admin database
//     await mongoose.connection.db.admin().ping();
//     res.send("PONG from MongoDB!");
//   } catch (err) {
//     res.status(500).send("MongoDB ping failed: " + err.message);
//   }
// });

// SIGNUP ** NEW IN PHASE 4**
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    const user = await User.create({ username, hash });
    res.send(`User ${user.username} created in MongoDB!`);
  } catch (err) {
    // duplicate key → username taken
    if (err.code === 11000)
      return res.status(400).send("Username already exists");
    res.status(500).send("Error: " + err.message);
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  const token = jwt.sign({ sub: user._id }, JWT_SECRET, { expiresIn: "1h" });
  if (!user) return res.status(400).send("Login failed");
  const ok = await bcrypt.compare(password, user.hash);
  res.json({ token });
  if (!ok) return res.status(400).send("Login failed");
  res.send("Logged in via MongoDB!");
});

// Middleware to require JWT
// **NEW IN PHASE 6**
function requireJwt(req, res, next) {
  const auth = req.headers.authorization?.split(" ")[1];
  if (!auth) return res.status(401).send("Missing token");
  try {
    const payload = jwt.verify(auth, JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch {
    res.status(401).send("Invalid token");
  }
}
app.get("/api/data", requireJwt, (req, res) => {
  res.send(`Secret data for user ${req.userId}`);
});

app.listen(3000, () => console.log("Server on http://localhost:3000"));
