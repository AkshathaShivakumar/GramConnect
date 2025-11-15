const mongoose = require("mongoose");

const AmbulanceSchema = new mongoose.Schema({
  name: String,
  phone: String,
  status: { type: String, default: "available" }, // available, on-trip
  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number], default: [0, 0] } // [lng, lat]
  },
  createdAt: { type: Date, default: Date.now }
});

AmbulanceSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Ambulance", AmbulanceSchema);
