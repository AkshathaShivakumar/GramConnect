const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const hospitalRoutes = require("./routes/hospitalRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const ivrRoutes = require("./routes/ivrWebhook");
const nearbyRoutes = require("./routes/nearbyRoutes");
const firstAidRoutes = require("./routes/firstAidRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");
const historyRoutes = require("./routes/historyRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB error:", err));

app.get("/", (req, res) => res.send("GRAM CONNECT API running"));

// Routes
app.use("/hospitals", hospitalRoutes);
app.use("/doctors", doctorRoutes);
app.use("/patients", patientRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/ivr", ivrRoutes);
app.use("/nearby", nearbyRoutes);
app.use("/firstaid", firstAidRoutes);
app.use("/emergency", emergencyRoutes);
app.use("/history", historyRoutes);


// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running http://localhost:${PORT}`));
