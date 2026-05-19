const express = require("express");
const router = express.Router();

const Complaint = require("../models/Complaint");

/* Submit Complaint */
router.post("/", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);

    await complaint.save();

    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Active Complaints */
router.get("/active/:userId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.params.userId,
      status: { $in: ["Pending", "In Progress"] },
    }).sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Resolved Complaints */
router.get("/resolved/:userId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.params.userId,
      status: "Resolved",
    }).sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* All User Complaints */
router.get("/user/:userId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;