const express = require("express");

const router = express.Router();

const ParkingArea = require("../models/ParkingArea");

/* GET ALL AREAS */
router.get("/areas", async (req, res) => {
  try {
    const areas = await ParkingArea.find();

    const updatedAreas = areas.map((area) => {
      const available = area.slots.filter(
        (slot) => slot.status === "vacant"
      ).length;

      return {
        ...area._doc,
        available,
        total: area.slots.length,
      };
    });

    res.json(updatedAreas);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* GET SINGLE AREA */
router.get("/areas/:id", async (req, res) => {
  try {
    const area = await ParkingArea.findById(
      req.params.id
    );

    res.json(area);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* UPDATE SLOT */
router.put(
  "/areas/:areaId/slots/:slotId",

  async (req, res) => {

    try {

      const { status } = req.body;

      const area =
        await ParkingArea.findById(
          req.params.areaId
        );

      if (!area) {

        return res.status(404).json({
          message: "Parking area not found",
        });
      }

      const slot =
        area.slots.id(
          req.params.slotId
        );

      if (!slot) {

        return res.status(404).json({
          message: "Slot not found",
        });
      }

      /* UPDATE STATUS */
      slot.status = status;

      /* CLEAR VEHICLE NUMBER WHEN VACANT */
      if (status === "vacant") {
        slot.vehicleNumber = "";
      }

      await area.save();

      res.json({
        success: true,
        slot,
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        error: err.message,
      });
    }
  }
);

module.exports = router;