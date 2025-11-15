const mongoose = require("mongoose");

const HospitalSchema = new mongoose.Schema({
  ivr_code: Number,
  name_en: String,
  name_kn: String,
  location_en: String,
  location_kn: String,
  phone: String,
  voice_tag_url: String,
  // GeoJSON Point: coordinates = [lng, lat]
  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number], default: [0, 0] }
  }
});

HospitalSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Hospital", HospitalSchema);
