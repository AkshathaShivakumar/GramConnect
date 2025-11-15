const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  ivr_code: Number,
  name_en: String,
  name_kn: String,
  age: Number,
  phone: String,
  address_en: String,
  address_kn: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Patient", PatientSchema);
