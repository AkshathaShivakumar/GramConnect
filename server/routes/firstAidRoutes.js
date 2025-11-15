const express = require("express");
const router = express.Router();
const FirstAid = require("../models/FirstAid");

router.get("/", async (req, res) => {
  try {
    const tips = await FirstAid.find();
    res.json(tips);
  } catch (err) {
    res.status(500).json({ error: "Unable to load first aid tips" });
  }
});

module.exports = router;
