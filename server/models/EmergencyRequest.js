const mongoose = require("mongoose");

const EmergencySchema = new mongoose.Schema({
  caller_phone: String,
  caller_name: String,
  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number], default: [0, 0] } // [lng, lat]
  },
  nearestAmbulances: [{ type: mongoose.Schema.Types.ObjectId, ref: "Ambulance" }],
  assignedAmbulance: { type: mongoose.Schema.Types.ObjectId, ref: "Ambulance", default: null },
  status: { type: String, default: "pending" }, // pending, accepted, enroute, completed, cancelled
  createdAt: { type: Date, default: Date.now }
});

EmergencySchema.index({ location: "2dsphere" });

module.exports = mongoose.model("EmergencyRequest", EmergencySchema);
