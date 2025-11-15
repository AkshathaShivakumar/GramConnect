const express = require("express");
const Hospital = require("../models/Hospital");
const router = express.Router();

router.get("/", async (req, res) => {
  const list = await Hospital.find();
  res.json(list);
});

router.get("/:id", async (req, res) => {
  const h = await Hospital.findById(req.params.id);
  if (!h) return res.status(404).json({ error: "not found" });
  res.json(h);
});

router.post("/", async (req, res) => {
  const h = new Hospital(req.body);
  await h.save();
  res.status(201).json(h);
});

router.put("/:id", async (req, res) => {
  const h = await Hospital.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(h);
});

router.delete("/:id", async (req, res) => {
  await Hospital.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
