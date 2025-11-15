const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  ivr_code: Number,
  name_en: String,
  name_kn: String,
  specialization_en: String,
  specialization_kn: String,
  hospital_en: String,
  hospital_kn: String,
  hospital_id: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: false },
  phone: String,
  location_en: String,
  location_kn: String
});

module.exports = mongoose.model("Doctor", DoctorSchema);
