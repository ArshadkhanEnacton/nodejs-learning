const AppError = require("../errors/AppError");

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError("You don't have permission to access this resource", 403)
      );
    }

    next();
  };
};

module.exports = authorizeRoles;