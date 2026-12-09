const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    minlength: [3, "Name must be at least 3 characters"],
    maxlength: [50, "Name cannot exceed 50 characters"]
  },

  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [1, "Age must be at least 1"],
    max: [120, "Age cannot exceed 120"]
  },

   password: {
    type: String,
    required: [true, "Password is required"],
    select: false
  }, 

  role: {
  type: String,
  enum: ["user", "admin"],
  default: "user"
  }
});

const User = mongoose.model("User", userSchema);

module.exports = User;