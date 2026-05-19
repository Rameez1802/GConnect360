const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  slotNumber: String,

  status: {
    type: String,
    enum: ["vacant", "occupied"],
    default: "vacant",
  },

  vehicleNumber: {
    type: String,
    default: "",
  },
});

const parkingAreaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  slots: [slotSchema],
});

module.exports = mongoose.model(
  "ParkingArea",
  parkingAreaSchema
);