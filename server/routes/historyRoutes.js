const express = require("express");
const router = express.Router();
const Emergency = require("../models/Emergency");

// Get emergency logs
router.get("/emergency", async (req, res) => {
  const logs = await Emergency.find().sort({ createdAt: -1 });
  res.json(logs);
});

module.exports = router;
