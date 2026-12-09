const authService = require("../services/authService");

const login = async (req, res) => {
  const { name, password } = req.body;

  const result = await authService.login(name, password);

  res.status(200).json({
    success: true,
    message: "Login successful",
    ...result
  });
};
const getMyProfile = async (req, res) => {
  const user = await authService.getMyProfile(req.user.id);

  res.status(200).json({
    success: true,
    user
  });
};

module.exports = { login, getMyProfile };