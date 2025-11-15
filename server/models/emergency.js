const mongoose = require("mongoose");

const EmergencySchema = new mongoose.Schema({
  lat: Number,
  lng: Number,
  phone: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Emergency", EmergencySchema);
