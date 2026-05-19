const express = require("express");
const router = express.Router();

const Vehicle = require("../models/Vehicle");

/* Search Vehicle */
router.get("/search", async (req, res) => {
  try {
    const { vehicleNumber } = req.query;

    if (!vehicleNumber) {
      return res.status(400).json({
        message: "Vehicle number required",
      });
    }

    const vehicle = await Vehicle.findOne({
      vehicleNumber: vehicleNumber.toUpperCase(),
    });

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    res.json(vehicle);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;