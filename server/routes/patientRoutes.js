const express = require("express");
const Patient = require("../models/Patient");
const router = express.Router();

router.get("/", async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

router.get("/:id", async (req, res) => {
  const p = await Patient.findById(req.params.id);
  if (!p) return res.status(404).json({ error: "Patient not found" });
  res.json(p);
});

router.post("/", async (req, res) => {
  const p = new Patient(req.body);
  await p.save();
  res.status(201).json(p);
});

router.put("/:id", async (req, res) => {
  const p = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
});

router.delete("/:id", async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
