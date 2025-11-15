const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  ivr_code: Number,
  patient_name_en: String,
  patient_name_kn: String,
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: false },
  doctor_name_en: String,
  doctor_name_kn: String,
  doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: false },
  status_en: String,
  status_kn: String,
  auto_date: String,
  slot_index: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
