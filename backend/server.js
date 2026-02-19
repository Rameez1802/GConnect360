require("dotenv").config({path: "./backend/.env"})
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use("/auth", require("./routes/auth"));


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Complaint = require("./models/Complaint");
const LostItem = require("./models/LostItem");
const Vehicle = require("./models/Vehicle");

// Submit complaint
app.post("/complaints", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get active complaints
app.get("/complaints/active/:userId", async (req, res) => {
  const complaints = await Complaint.find({
    user: req.params.userId,
    status: { $in: ["Pending", "In Progress"] },
  }).sort({ createdAt: -1 });

  res.json(complaints);
});

// Get resolved complaints
app.get("/complaints/resolved/:userId", async (req, res) => {
  const complaints = await Complaint.find({
    user: req.params.userId,
    status: { $in: ["Resolved"] },
  }).sort({ createdAt: -1 });

  res.json(complaints);
});

app.get("/complaints/user/:userId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.params.userId
    }).sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// submit lost item
app.post("/lost-items", async (req, res) => {
  try {
    const item = new LostItem(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get lost items only
app.get("/lost-items/lost", async (req, res) => {
  try {
    const items = await LostItem.find({ status: "Lost" })
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get found items
app.get("/lost-items/found", async (req, res) => {
  try {
    const items = await LostItem.find({ status: "Found" })
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/lost-items", async (req, res) => {
  try {
    const items = await LostItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/vehicles/search", async (req, res) => {
  try {
    const { vehicleNumber } = req.query;

    if (!vehicleNumber) {
      return res.status(400).json({ message: "Vehicle number required" });
    }

    const vehicle = await Vehicle.findOne({
      vehicleNumber: vehicleNumber.toUpperCase(),
    });

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT,"0.0.0.0", () => {
  console.log("Server running on port 5000");
});


// Admin Panel Routes
app.get("/lost-items/:id", async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put("/lost-items/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedItem = await LostItem.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(updatedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

