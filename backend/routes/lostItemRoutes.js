const express = require("express");
const router = express.Router();

const LostItem = require("../models/LostItem");

/* Submit Lost Item */
router.post("/", async (req, res) => {
  try {
    const item = new LostItem(req.body);

    await item.save();

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Get Lost Items */
router.get("/lost", async (req, res) => {
  try {
    const items = await LostItem.find({
      status: "Lost",
    }).sort({ createdAt: -1 });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Get Found Items */
router.get("/found", async (req, res) => {
  try {
    const items = await LostItem.find({
      status: "Found",
    }).sort({ createdAt: -1 });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Get All Items */
router.get("/", async (req, res) => {
  try {
    const items = await LostItem.find()
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;