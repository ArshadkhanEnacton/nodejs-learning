const express = require("express");
const router = express.Router();
const validate = require("../../middleware/validate");
const loginSchema = require("../../validators/authValidator");
const asyncHandler = require("../../utils/asyncHandler");
const authMiddleware = require("../../middleware/authMiddleware");
const { login, getMyProfile } = require("../../controllers/authController");
const loginLimiter = require("../../middleware/rateLimiter");

// Login route
router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  asyncHandler(login)
);
router.get(
  "/me",
  authMiddleware,
  asyncHandler(getMyProfile)
);


module.exports = router;