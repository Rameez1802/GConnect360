const express = require("express");
const speakeasy = require("speakeasy");
const User = require("../models/User");

const router = express.Router();


/* ============================= */
/* ✅ REGISTER USER */
/* ============================= */

router.post("/register", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      phone,
      admissionNo,
      profilePhoto,
      idFront,
      idBack,
    } = req.body;

    const existingUser = await User.findOne({ phone });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const secret = speakeasy.generateSecret({
      length: 20,
      name: `CampusConnect`
    });

    const newUser = new User({
      firstName,
      lastName,
      phone,
      admissionNo,
      profilePhoto, // base64
      idFront,
      idBack,
      secret: secret.base32,
      approvalStatus: "pending",
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration successful",
      otpauth_url: secret.otpauth_url,  // 👈 send to frontend
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================= */
/* ✅ CHECK PHONE */
/* ============================= */

router.post("/check-phone", async (req, res) => {
  const { phone } = req.body;

  const user = await User.findOne({ phone });

  if (!user) {
    return res.status(404).json({ message: "NOT_REGISTERED" });
  }

  if (user.approvalStatus === "pending") {
    return res.status(403).json({ message: "PENDING_APPROVAL" });
  }

  if (user.approvalStatus === "rejected") {
    return res.status(403).json({ message: "ACCOUNT_REJECTED" });
  }

  res.json({ message: "OTP_REQUIRED" });
});

/* ============================= */
/* ✅ VERIFY OTP */
/* ============================= */

router.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;

  const user = await User.findOne({ phone });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.approvalStatus !== "approved") {
    return res.status(403).json({ message: "WAIT_FOR_APPROVAL" });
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
      profilePhoto: user.profilePhoto
    },
  });
});

module.exports = router;