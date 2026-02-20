const express = require("express");
const speakeasy = require("speakeasy");
const User = require("../models/User");
const upload = require("../middlewares/upload");

const router = express.Router();

/* =========================================
   ✅ SIGNUP ROUTE
========================================= */

router.post(
  "/signup",
  upload.fields([
    { name: "profilePhoto", maxCount: 1 },
    { name: "idFront", maxCount: 1 },
    { name: "idBack", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { firstName, lastName, phone, admissionNo } = req.body;

      if (!firstName || !lastName || !phone || !admissionNo) {
        return res.status(400).json({ message: "All fields required" });
      }

      const existingUser = await User.findOne({ phone });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const secret = speakeasy.generateSecret().base32;

      const newUser = new User({
        firstName,
        lastName,
        phone,
        admissionNo,
        profilePhoto: req.files.profilePhoto[0].path,
        idFront: req.files.idFront[0].path,
        idBack: req.files.idBack[0].path,
        secret,
        status: "pending",
      });

      await newUser.save();

      res.status(201).json({
        message: "Signup successful. Wait for admin approval.",
      });

    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server Error" });
    }
  }
);

/* =========================================
   ✅ CHECK PHONE
========================================= */

router.post("/check-phone", async (req, res) => {
  const { phone } = req.body;

  const user = await User.findOne({ phone });

  if (!user) {
    return res.status(404).json({ message: "NOT_REGISTERED" });
  }

  // 🚨 NEW: Block if not approved
  if (user.status !== "approved") {
    return res.status(403).json({
      message: "ACCOUNT_PENDING_APPROVAL",
    });
  }

  res.json({ message: "OTP_REQUIRED" });
});

/* =========================================
   ✅ VERIFY OTP
========================================= */

router.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;

  const user = await User.findOne({ phone });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 🚨 Safety check
  if (user.status !== "approved") {
    return res.status(403).json({
      message: "ACCOUNT_PENDING_APPROVAL",
    });
  }

  const verified = speakeasy.totp.verify({
    secret: user.secret,
    encoding: "base32",
    token: otp,
    window: 1,
  });

  if (!verified) {
    return res.status(401).json({ message: "Invalid OTP" });
  }

  res.json({
    message: "Login successful",
    success: true,
    user: {
      _id: user._id,
      phone: user.phone,
      firstName: user.firstName,
      lastName: user.lastName,
      admissionNo: user.admissionNo,
      profilePhoto: user.profilePhoto,
    },
  });
});

/* =========================================
   ✅ ADMIN APPROVAL
========================================= */

router.put("/approve/:id", async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      status: "approved",
    });

    res.json({ message: "User approved successfully" });

  } catch (err) {
    res.status(500).json({ message: "Error approving user" });
  }
});

module.exports = router;