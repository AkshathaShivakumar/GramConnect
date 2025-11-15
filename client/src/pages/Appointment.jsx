import { useEffect, useState } from "react";

export default function Appointment() {
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [selectedHospital, setSelectedHospital] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // 🔹 Load hospitals from backend
  useEffect(() => {
    fetch("http://localhost:5000/hospitals")
      .then(res => res.json())
      .then(data => setHospitals(data));
  }, []);

  // 🔹 Load doctors when hospital is selected
  useEffect(() => {
    if (!selectedHospital) return;

    fetch(`http://localhost:5000/doctors?hospitalId=${selectedHospital}`)
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, [selectedHospital]);

  return (
    <div style={{ padding: 20 }}>
      <h2>📅 Book Appointment</h2>

      {/* Hospital Dropdown */}
      <div style={{ marginTop: 20 }}>
        <label>🏥 Select Hospital:</label><br />
        <select
          value={selectedHospital}
          onChange={(e) => setSelectedHospital(e.target.value)}
          style={{ width: "300px", padding: "10px", marginTop: "8px" }}
        >
          <option value="">-- Select Hospital --</option>
          {hospitals.map((h) => (
            <option key={h._id} value={h._id}>
              {h.name_en} ({h.location_en})
            </option>
          ))}
        </select>
      </div>

      {/* Doctor Dropdown */}
      <div style={{ marginTop: 20 }}>
        <label>👨‍⚕️ Select Doctor:</label><br />
        <select
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
          disabled={!selectedHospital}
          style={{ width: "300px", padding: "10px", marginTop: "8px" }}
        >
          <option value="">-- Select Doctor --</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name_en} ({d.speciality || "Specialist"})
            </option>
          ))}
        </select>
      </div>

      {/* Date Picker */}
      <div style={{ marginTop: 20 }}>
        <label>📅 Select Date:</label><br />
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          disabled={!selectedDoctor}
          style={{ width: "300px", padding: "10px", marginTop: "8px" }}
        />
      </div>

      {/* Submit Button */}
      <button
        disabled={!selectedHospital || !selectedDoctor || !selectedDate}
        style={{
          marginTop: 30,
          padding: "12px 25px",
          backgroundColor:
            !selectedHospital || !selectedDoctor || !selectedDate
              ? "#ccc"
              : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor:
            !selectedHospital || !selectedDoctor || !selectedDate
              ? "not-allowed"
              : "pointer",
        }}
      >
        Continue (Backend connection coming soon)
      </button>
    </div>
  );
}
