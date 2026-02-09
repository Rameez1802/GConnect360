const express = require("express");
const speakeasy = require("speakeasy");
const User = require("../models/User");

const router = express.Router();

/* ✅ CHECK PHONE */
router.post("/check-phone", async (req, res) => {
    const { phone } = req.body;

    const user = await User.findOne({ phone });

    if (!user) {
        return res.status(404).json({ message: "NOT_REGISTERED" });
    }

    res.json({ message: "OTP_REQUIRED" });
});

/* ✅ VERIFY OTP */
router.post("/verify-otp", async (req, res) => {
    const { phone, otp } = req.body;

    const user = await User.findOne({ phone });

    if (!user) {
        return res.status(404).json({ message: "User not found" });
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
            name: user.name,
            admissionNo: user.admissionNo,
            course: user.course,
            department: user.department,
            year: user.year,
            semester: user.semester,
        },
    });
});


module.exports = router;
