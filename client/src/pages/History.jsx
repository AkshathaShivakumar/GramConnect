import { useEffect, useState } from "react";

export default function History() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/history/emergency")
      .then((res) => res.json())
      .then((data) => setLogs(data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📄 Patient History</h2>

      {logs.map((item) => (
        <div
          key={item._id}
          style={{
            padding: 15,
            margin: "10px 0",
            border: "1px solid #ddd",
            borderRadius: 8,
            background: "#fafafa",
          }}
        >
          <p>
            <strong>Date:</strong>{" "}
            {new Date(item.createdAt).toLocaleString()}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            <a href={`https://maps.google.com/?q=${item.lat},${item.lng}`}>
              Open in Maps
            </a>
          </p>
        </div>
      ))}
    </div>
  );
}
