const validateUser = (req, res, next) => {
  const { name, age } = req.body;

  if (!name || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Name is required"
    });
  }

  if (age === undefined || age === null) {
    return res.status(400).json({
      success: false,
      message: "Age is required"
    });
  }

  if (typeof age !== "number") {
    return res.status(400).json({
      success: false,
      message: "Age must be a number"
    });
  }

  if (age < 1 || age > 120) {
    return res.status(400).json({
      success: false,
      message: "Age must be between 1 and 120"
    });
  }

  next();
};

module.exports = validateUser;