const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "username is required"],
    unique: [true, "username is already in use"],
  },
  email: {
    type: String,
    required: [true, "email address is required"],
    unique: [true, "email address is already in use"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
  },
  bio: {
    type: String,
  },
  profileImage: {
    type: String,
    default: "https://cdn-icons-png.freepik.com/512/10337/10337609.png",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
