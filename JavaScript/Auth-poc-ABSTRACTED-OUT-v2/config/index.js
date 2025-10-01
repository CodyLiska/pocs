const requiredEnv = (name) => {
  const val = process.env[name];
  if (!val) throw new Error(`Missing required env var ${name}`);
  return val;
};

module.exports = {
  MONGODB_URI: requiredEnv("MONGODB_URI"),
  JWT_SECRET: requiredEnv("JWT_SECRET"),
  SALT_ROUNDS: Number(process.env.SALT_ROUNDS) || 10,
  ALLOWED_EMAILS: (process.env.ALLOWED_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:8080",
  NODE_ENV: process.env.NODE_ENV || "development",
};
