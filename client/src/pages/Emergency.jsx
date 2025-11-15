import { useState } from "react";

export default function Emergency() {
  const [status, setStatus] = useState("");

  const sendEmergency = () => {
    setStatus("Sending emergency alert...");

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      const res = await fetch("http://localhost:5000/emergency/alert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ lat, lng }),
      });

      const data = await res.json();
      console.log(data);

      setStatus("🚑 Help request submitted. Nearest hospital notified.");
    });
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h2>🚨 Emergency SOS</h2>

      <button
        onClick={sendEmergency}
        style={{
          padding: "20px 40px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          fontSize: "1.5rem",
          borderRadius: "50px",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        🚨 EMERGENCY HELP
      </button>

      <p style={{ marginTop: "20px", color: "green", fontSize: "1.2rem" }}>
        {status}
      </p>
    </div>
  );
}
