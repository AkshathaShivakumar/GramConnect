const mongoose = require("mongoose");

const FirstAidSchema = new mongoose.Schema({
  code: String,
  title_en: String,
  title_kn: String,
  steps_en: [String],
  steps_kn: [String]
});

module.exports = mongoose.model("FirstAid", FirstAidSchema);
