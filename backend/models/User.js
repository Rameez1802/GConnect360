const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  phone: { type: String, unique: true },
  admissionNo: String,

  profilePhoto: String, // base64 string
  idFront: String,      // base64 string
  idBack: String,       // base64 string

  secret: String,

  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
});

module.exports = mongoose.model("User", userSchema);