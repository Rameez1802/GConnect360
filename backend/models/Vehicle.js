const mongoose = require("mongoose");

const VehicleSchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true, unique: true },
  ownerName: String,
  ownerType: { type: String }, // Student | Faculty | Staff
  vehicleType: String, // Bike | Car
  vehicleBrand: String,
  contactNumber: String,
  address: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Vehicle", VehicleSchema);
