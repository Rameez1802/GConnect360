const mongoose = require("mongoose");

const lostItemSchema = new mongoose.Schema({
  title: String,
  location: String,
  description: String,
  contactName: String,
  contactNumber: String,
  image: String,
  status: {
    type: String,
    default: "Lost"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("LostItem", lostItemSchema);
