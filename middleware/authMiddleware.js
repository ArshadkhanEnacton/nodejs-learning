const jwt = require("jsonwebtoken");
const AppError = require("../errors/AppError");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Access denied. No token provided.", 401));
  }

  const token = authHeader.split(" ")[1];

 try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // console.log("JWT verified. User IDDD:", decoded.id);

  const user = await User.findById(decoded.id).select("role");

  // console.log("User found:", !!user);

  if (!user) {
    return next(new AppError("User not found", 401));
  }

  req.user = {
    id: decoded.id,
    role: user.role
  };

  next();

} catch (error) {
  console.error("Auth middleware error:", error.message);

  return next(
    new AppError("Authentication failed", 401)
  );
}
};

module.exports = authMiddleware;