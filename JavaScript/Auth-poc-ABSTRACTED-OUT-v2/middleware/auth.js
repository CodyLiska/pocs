const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

if (!JWT_SECRET) throw new Error("Missing JWT_SECRET");

// Protect routes that require a valid JWT
function requireJwt(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Missing Authorization token",
    });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}

module.exports = { requireJwt };
