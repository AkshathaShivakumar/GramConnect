const express = require("express");
const router = express.Router();
const Hospital = require("../models/Hospital");
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));

require("dotenv").config();

// Twilio (or another SMS provider later)
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_TOKEN;
let twilioClient = null;

if (accountSid && authToken) {
  twilioClient = require("twilio")(accountSid, authToken);
}

// 🔥 Emergency Alert Endpoint
router.post("/alert", async (req, res) => {
  const { lat, lng } = req.body;

  if (!lat || !lng) {
    return res.status(400).json({ error: "lat, lng required" });
  }

  try {
    // 1️⃣ Find nearest hospital (within 15 km)
    const hospitals = await Hospital.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat],
          },
          $maxDistance: 15000,
        },
      },
    }).limit(1);

    const nearest = hospitals[0];

    // 2️⃣ Prepare alert message
    let message = `🚨 EMERGENCY ALERT!
Location: https://www.google.com/maps?q=${lat},${lng}
Please send ambulance immediately.`;

    console.log("Nearest hospital:", nearest);

    // 3️⃣ Send SMS (if Twilio is configured)
    if (twilioClient && nearest?.phone) {
      await twilioClient.messages.create({
        from: process.env.TWILIO_PHONE, // Your Twilio Number
        to: nearest.phone,              // Hospital/ambulance
        body: message,
      });
    }

    res.json({
      status: "success",
      nearestHospital: nearest,
      message: "Emergency alert sent.",
    });
  } catch (err) {
    console.error("Emergency Error:", err);
    res.status(500).json({ error: "Emergency alert failed" });
  }
});

module.exports = router;
