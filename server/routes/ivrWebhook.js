const express = require("express");
const router = express.Router();
const Hospital = require("../models/Hospital");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");

router.post("/twilio/entry", async (req, res) => {
  const hospitals = await Hospital.find().sort({ ivr_code: 1 });
  let twiml = `<?xml version="1.0" encoding="UTF-8"?><Response>`;
  twiml += `<Say language="en-IN">Welcome to Gram Connect. Press the number for the hospital.</Say>`;
  twiml += `<Gather numDigits="2" action="/ivr/selection" method="POST">`;
  hospitals.forEach(h => {
    twiml += `<Say language="en-IN">Press ${h.ivr_code} for ${h.name_en}</Say>`;
  });
  twiml += `</Gather>`;
  twiml += `<Say language="en-IN">No input received. Goodbye.</Say></Response>`;
  res.type("text/xml").send(twiml);
});

router.post("/selection", async (req, res) => {
  const digits = req.body.Digits;
  const chosen = await Hospital.findOne({ ivr_code: Number(digits) });
  let twiml = `<?xml version="1.0" encoding="UTF-8"?><Response>`;
  if (!chosen) {
    twiml += `<Say language="en-IN">Invalid choice. Goodbye.</Say></Response>`;
    res.type("text/xml").send(twiml);
    return;
  }
  if (chosen.voice_tag_url) twiml += `<Play>${chosen.voice_tag_url}</Play>`;
  else twiml += `<Say language="en-IN">You selected ${chosen.name_en}</Say>`;
  twiml += `<Gather numDigits="1" action="/ivr/book?hospitalId=${chosen._id}" method="POST">`;
  twiml += `<Say language="en-IN">Press 1 to book an appointment. Press 2 to hear again.</Say>`;
  twiml += `</Gather>`;
  twiml += `<Say language="en-IN">No input received. Goodbye.</Say></Response>`;
  res.type("text/xml").send(twiml);
});

router.post("/book", async (req, res) => {
  const choice = req.body.Digits;
  const hospitalId = req.query.hospitalId;
  if (choice !== "1") {
    let twiml = `<?xml version="1.0" encoding="UTF-8"?><Response><Say language="en-IN">Cancelled. Goodbye.</Say></Response>`;
    res.type("text/xml").send(twiml);
    return;
  }
  const doctor = await Doctor.findOne({ hospital_id: hospitalId }) || await Doctor.findOne();
  const callerPhone = req.body.From || "";
  const newPatient = new Patient({ name_en: `Caller ${callerPhone}`, name_kn: `ಕಾಲ್‍ರ್ ${callerPhone}`, phone: callerPhone });
  await newPatient.save();
  const slotDate = new Date(); slotDate.setDate(slotDate.getDate() + 1); slotDate.setHours(10,0,0,0);
  const appt = new Appointment({
    patient_name_en: newPatient.name_en,
    patient_name_kn: newPatient.name_kn,
    patient_id: newPatient._id,
    doctor_name_en: doctor ? doctor.name_en : "On-duty",
    doctor_name_kn: doctor ? doctor.name_kn : "ಡಾಕ्टर",
    doctor_id: doctor ? doctor._id : null,
    status_en: "Booked",
    status_kn: "ಬುಕ್ ಮಾಡಲಾಗಿದೆ",
    auto_date: slotDate.toISOString().replace(/\.\d+Z$/,"")
  });
  await appt.save();
  let twiml = `<?xml version="1.0" encoding="UTF-8"?><Response>`;
  twiml += `<Say language="en-IN">Your appointment is booked for ${appt.auto_date}. Thank you.</Say>`;
  twiml += `</Response>`;
  res.type("text/xml").send(twiml);
});

module.exports = router;
