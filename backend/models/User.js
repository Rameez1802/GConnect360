const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  phone: {
    type: String,
    unique: true,
  },

  admissionNo: String,

  role: {
    type: String,
    enum: [
      "Student",
      "Faculty",
      "Staff",
      "Security Guard",
    ],
    default: "Student",
  },

  profilePhoto: String,

  idFront: String,

  idBack: String,

  secret: String,

  approvalStatus: {
    type: String,
    enum: [
      "pending",
      "approved",
      "rejected",
    ],
    default: "pending",
  },
});

module.exports = mongoose.model(
  "User",
  userSchema
);