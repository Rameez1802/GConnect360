const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    required: true,
  },

  admissionNo: {
    type: String,
    required: true,
  },

  course: {
    type: String,
    required: true,
  },

  department: {
    type: String,
    required: true,
  },

  year: {
    type: String,
    required: true,
  },

  semester: {
    type: String,
    required: true,
  },

  secret: {
    type: String,
    required: true, // OTP secret
  },
});

module.exports = mongoose.model("User", UserSchema);

