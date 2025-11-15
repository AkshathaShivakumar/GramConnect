export default function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px 20px",
        fontFamily: "sans-serif",
      }}
    >
      <img
        src="https://i.imgur.com/d3N4kD8.png"
        alt="GramConnect Logo"
        style={{ width: "220px", marginBottom: "20px" }}
      />

      <h1 style={{ fontSize: "2.2rem", marginBottom: "10px" }}>
        Welcome to GramConnect
      </h1>

      <h3 style={{ fontWeight: "normal", color: "#555" }}>
        Your Rural Digital Health Assistant
      </h3>

      <button
        style={{
          padding: "12px 28px",
          marginTop: "30px",
          fontSize: "1.1rem",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer",
        }}
      >
        Login as Patient
      </button>

      <p style={{ marginTop: "15px", color: "gray" }}>
        (Signup & login module coming soon)
      </p>

      <p style={{ marginTop: "50px", fontSize: "0.9rem", color: "#888" }}>
        Use the navigation above to access health services
      </p>
    </div>
  );
}
