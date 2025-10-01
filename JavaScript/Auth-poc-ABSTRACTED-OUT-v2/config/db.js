const mongoose = require("mongoose");
const { MONGODB_URI, NODE_ENV } = require("./index");

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      autoIndex: NODE_ENV !== "production",
      serverSelectionTimeoutMS: 5000,
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
