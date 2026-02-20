const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },

  lastName: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
    unique: true,
  },

  admissionNo: {
    type: String,
    required: true,
  },

  profilePhoto: {
    type: String,
    required: true,
  },

  idFront: {
    type: String,
    required: true,
  },

  idBack: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },

  secret: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("User", UserSchema);

