const express = require("express");
const Doctor = require("../models/Doctor");
const router = express.Router();

router.get("/", async (req, res) => {
  const docs = await Doctor.find();
  res.json(docs);
});

router.get("/:id", async (req,res)=>{
  const d = await Doctor.findById(req.params.id);
  if(!d) return res.status(404).json({error:"not found"});
  res.json(d);
});

router.post("/", async (req, res) => {
  const d = new Doctor(req.body);
  await d.save();
  res.status(201).json(d);
});

router.put("/:id", async (req, res) => {
  const d = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(d);
});

router.delete("/:id", async (req, res) => {
  await Doctor.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
