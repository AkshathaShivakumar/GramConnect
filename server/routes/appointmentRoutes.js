const express = require("express");
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const router = express.Router();

async function computeNextAvailable(doctorId) {
  const SLOTS_PER_DAY = 8;
  const SLOT_START_HOUR = 10;
  const SLOT_MINUTES = 0;

  const today = new Date();
  for (let addDays = 1; addDays <= 30; addDays++) {
    const day = new Date(today);
    day.setDate(today.getDate() + addDays);
    const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0,0,0);
    const dayEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 23,59,59);
    const count = await Appointment.countDocuments({
      doctor_id: doctorId,
      createdAt: { $gte: dayStart, $lte: dayEnd }
    });
    if (count < SLOTS_PER_DAY) {
      const slotIndex = count;
      const slotHour = SLOT_START_HOUR + slotIndex;
      const slotDate = new Date(day.getFullYear(), day.getMonth(), day.getDate(), slotHour, SLOT_MINUTES);
      const slotIso = slotDate.toISOString().replace(/\.\d+Z$/,"");
      return { iso: slotIso, slotIndex };
    }
  }
  const fallback = new Date(today);
  fallback.setDate(today.getDate() + 31);
  fallback.setHours(SLOT_START_HOUR, SLOT_MINUTES, 0, 0);
  return { iso: fallback.toISOString().replace(/\.\d+Z$/,""), slotIndex: 0 };
}

router.get("/", async (req, res) => {
  const list = await Appointment.find().sort({ createdAt: -1 });
  res.json(list);
});

router.post("/", async (req, res) => {
  const a = new Appointment(req.body);
  await a.save();
  res.status(201).json(a);
});

router.post("/book", async (req, res) => {
  try {
    const { patientId, patient_name_en, patient_name_kn, phone, doctorId, doctor_name_en, doctor_name_kn } = req.body;

    let patient = null;
    if (patientId) patient = await Patient.findById(patientId);
    if (!patient) {
      const newPatient = new Patient({
        name_en: patient_name_en || "Unknown",
        name_kn: patient_name_kn || "ಅಪ್ರಕಟ",
        phone: phone || ""
      });
      await newPatient.save();
      patient = newPatient;
    }

    let doctor = null;
    if (doctorId) doctor = await Doctor.findById(doctorId);
    if (!doctor && doctor_name_en) doctor = await Doctor.findOne({ name_en: doctor_name_en });
    if (!doctor) doctor = await Doctor.findOne();
    if (!doctor) return res.status(400).json({ error: "No doctor available" });

    const slot = await computeNextAvailable(doctor._id);
    const appt = new Appointment({
      patient_name_en: patient.name_en,
      patient_name_kn: patient.name_kn,
      patient_id: patient._id,
      doctor_name_en: doctor.name_en,
      doctor_name_kn: doctor.name_kn,
      doctor_id: doctor._id,
      status_en: "Booked",
      status_kn: "ಬುಕ್ ಮಾಡಲಾಗಿದೆ",
      auto_date: slot.iso,
      slot_index: slot.slotIndex
    });
    await appt.save();
    res.status(201).json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Booking failed" });
  }
});

router.put("/:id/status", async (req, res) => {
  const { status_en, status_kn } = req.body;
  const a = await Appointment.findByIdAndUpdate(req.params.id, { status_en, status_kn }, { new: true });
  res.json(a);
});

module.exports = router;
