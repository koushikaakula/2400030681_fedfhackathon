import { useEffect, useState } from "react";

export default function Footer() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        padding: "15px",
        background: "white",
        borderTop: "1px solid #ccc",
        position: "fixed",
        bottom: 0,
        left: 0,
        display: "flex",
        justifyContent: "space-between",
        fontSize: "14px",
        color: "#555",
        zIndex: 99,
      }}
    >
      {/* LEFT SIDE — DATE + TIME */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span>{dateTime.toLocaleDateString()}</span>
        <span>{dateTime.toLocaleTimeString()}</span>
      </div>

      {/* RIGHT SIDE — FEEDBACK */}
      <div style={{ display: "flex", flexDirection: "column", textAlign: "right" }}>
        <span>Feedback or Complaints:</span>
        <a
          href="mailto:koushikaakula0@gmail.com"
          style={{ color: "#0077cc", textDecoration: "underline" }}
        >
          koushikaakula0@gmail.com
        </a>
      </div>
    </div>
  );
}
