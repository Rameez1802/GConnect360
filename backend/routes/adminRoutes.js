const express = require("express");
const router = express.Router();

const Admin = require("../models/Admin");
const User = require("../models/User");
const Complaint = require("../models/Complaint");
const LostItem = require("../models/LostItem");

/* Admin Login */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res.status(400).json({
        message: "Fill all details",
      });
    }

    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(404).json({
        message: "You are not registered",
      });
    }

    if (admin.password !== password) {
      return res.status(401).json({
        message: "Password is incorrect",
      });
    }

    res.json({
      message: "Login successful",
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

/* Get Users */
router.get("/users", async (req, res) => {
  try {
    const { status, search } = req.query;

    let filter = {};

    if (status && status !== "All") {
      filter.approvalStatus = status;
    }

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    const users = await User.find(filter);

    res.json(users);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* Update User Status */
router.put("/users/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedUser =
      await User.findByIdAndUpdate(
        req.params.id,
        { approvalStatus: status },
        { new: true }
      );

    res.json(updatedUser);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* Get Complaints */
router.get("/complaints", async (req, res) => {
  try {
    const { status, search } = req.query;

    let filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const complaints = await Complaint.find(filter)
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(complaints);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* Update Complaint Status */
router.put("/complaints/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedComplaint =
      await Complaint.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

    res.json(updatedComplaint);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* Get Lost Items */
router.get("/lost-items", async (req, res) => {
  try {
    const { status, search } = req.query;

    let filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const items = await LostItem.find(filter)
      .sort({ createdAt: -1 });

    res.json(items);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

/* Update Lost Item Status */
router.put("/lost-items/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedItem =
      await LostItem.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

    res.json(updatedItem);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;