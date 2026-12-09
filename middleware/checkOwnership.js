const AppError = require("../errors/AppError");

const checkOwnership = (req, res, next) => {
  const isOwner = req.user.id === req.params.id;
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    return next(
      new AppError("You cannot access another user's account", 403)
    );
  }

  next();
};

module.exports = checkOwnership;