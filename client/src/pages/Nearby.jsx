import { useState } from "react";

export default function Nearby() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getNearbyHospitals = () => {
    setLoading(true);
    setError("");

    // Get GPS location
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        try {
          const res = await fetch(
            `http://localhost:5000/nearby?lat=${lat}&lng=${lng}`
          );

          const data = await res.json();

          setHospitals(data);
        } catch (err) {
          setError("Unable to fetch hospitals.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Please enable location permission.");
        setLoading(false);
      }
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏥 Nearby Hospitals</h2>

      <button
        onClick={getNearbyHospitals}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          marginTop: "15px",
        }}
      >
        📍 Find Nearby Hospitals
      </button>

      {loading && <p>Fetching hospitals...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* hospital list */}
      <ul style={{ marginTop: "20px", paddingLeft: 0 }}>
        {hospitals.map((h) => (
          <li
            key={h._id}
            style={{
              listStyle: "none",
              padding: "12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              marginBottom: "15px",
            }}
          >
            <strong>{h.name_en}</strong> 
            <br />
            <span style={{ color: "gray" }}>{h.name_kn}</span>
            <br />
            📍 {h.location_en} / {h.location_kn}
            <br />
            📞 {h.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}
