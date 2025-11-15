// server/routes/nearbyRoutes.js
const express = require("express");
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
const Hospital = require("../models/Hospital");
const router = express.Router();

/**
 * ✅ Route 1: Nearby Hospitals
 * Example: /nearby/hospitals?lat=13.1395&lng=77.3189
 */
router.get("/hospitals", async (req, res) => {
  try {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    const max = parseInt(req.query.max) || 20000; // 20km default radius

    if (isNaN(lat) || isNaN(lng)) {
      return res.status(400).json({ error: "lat and lng are required" });
    }

    // 1️⃣ Check local database first
    const localHospitals = await Hospital.find({
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [lng, lat] },
          $maxDistance: max,
        },
      },
    }).limit(20);

    if (localHospitals.length > 0) {
      console.log(`✅ Found ${localHospitals.length} hospitals in MongoDB`);
      return res.json(localHospitals);
    }

    // 2️⃣ Fallback to Google Places API
    const googleKey = process.env.GOOGLE_API_KEY;
    if (!googleKey) {
      return res.status(404).json({ error: "No GOOGLE_API_KEY found in .env" });
    }

    const googleURL = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${max}&type=hospital&key=${googleKey}`;
    const googleRes = await fetch(googleURL);
    const googleData = await googleRes.json();

    const results = (googleData.results || []).map((place) => ({
      name_en: place.name,
      location_en: place.vicinity,
      phone: place.formatted_phone_number || "N/A",
      location: {
        type: "Point",
        coordinates: [
          place.geometry.location.lng,
          place.geometry.location.lat,
        ],
      },
    }));

    res.json(results);
  } catch (err) {
    console.error("❌ Nearby error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * ✅ Route 2: Reverse Geocoding
 * Example: /nearby/reverse?lat=13.1395&lng=77.3189
 */
router.get("/reverse", async (req, res) => {
  const lat = req.query.lat;
  const lng = req.query.lng;

  if (!lat || !lng)
    return res.status(400).json({ error: "lat,lng required" });

  const key = process.env.GEOCODE_API_KEY || process.env.GOOGLE_API_KEY;
  const provider = process.env.GEOCODE_PROVIDER || "opencage";

  try {
    let url = "";
    if (provider === "opencage") {
      url = `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=${key}`;
    } else {
      url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${key}`;
    }

    const resp = await fetch(url);
    const data = await resp.json();

    const address =
      provider === "opencage"
        ? data.results?.[0]?.formatted
        : data.results?.[0]?.formatted_address;

    res.json({ address, raw: data });
  } catch (err) {
    console.error("❌ Reverse Geocode Error:", err);
    res.status(500).json({ error: "Reverse geocoding failed" });
  }
});

module.exports = router;
