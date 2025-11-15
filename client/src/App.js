import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import FirstAid from "./pages/FirstAid";
import Nearby from "./pages/Nearby";
import Appointment from "./pages/Appointment";
import Emergency from "./pages/Emergency";
import History from "./pages/History";

export default function App() {
  return (
    <Router>
      <div style={{ padding: 20, fontFamily: "sans-serif" }}>

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            fontSize: "1.1rem",
            marginBottom: "20px",
          }}
        >
          <Link to="/">🏠 Home</Link>
          <Link to="/nearby">🏥 Nearby</Link>
          <Link to="/firstaid">🩹 First Aid</Link>
          <Link to="/appointment">📅 Appointment</Link>
          <Link to="/emergency">🚨 Emergency</Link>
          <Link to="/history">📄 History</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nearby" element={<Nearby />} />
          <Route path="/firstaid" element={<FirstAid />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/history" element={<History />} />
        </Routes>

      </div>
    </Router>
  );
}
