import { useEffect, useState } from "react";

export default function FirstAid() {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/firstaid")
      .then(res => res.json())
      .then(data => setTips(data))
      .catch(() => setTips([]));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>🩹 First Aid Guidance / ಪ್ರಾಥಮಿಕ ಚಿಕಿತ್ಸೆ</h2>

      {tips.map(item => (
        <div
          key={item.code}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            margin: "15px 0",
            backgroundColor: "#fafafa"
          }}
        >
          <h3>{item.title_en} / {item.title_kn}</h3>

          <ul>
            {item.steps_en.map((step, i) => (
              <li key={i} style={{ marginBottom: "8px" }}>
                {step}
                <br />
                <span style={{ color: "gray" }}>
                  {item.steps_kn[i]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
