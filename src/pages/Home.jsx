import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={container}>
      <h1 style={title}>Mint My Pass</h1>

      <p style={subtitle}>
        Secure platform for booking and managing event tickets
      </p>

      <div style={cardBox}>
        <div style={card}>
          <h2>👤 Attendee</h2>
          <p>Book events and manage your tickets</p>

          <Link to="/user-signup">
            <button style={primaryBtn}>Sign Up</button>
          </Link>

          <Link to="/user-login">
            <button style={secondaryBtn}>Login</button>
          </Link>
        </div>

        <div style={card}>
          <h2>🎤 Organizer</h2>
          <p>Create events and sell tickets</p>

          <Link to="/organizer-signup">
            <button style={primaryBtn}>Sign Up</button>
          </Link>

          <Link to="/organizer-login">
            <button style={secondaryBtn}>Login</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* styles */

const container = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "#f5f5f5",
};

const title = {
  fontSize: "48px",
  fontWeight: "800",
};

const subtitle = {
  margin: "10px 0 40px",
  color: "#555",
};

const cardBox = {
  display: "flex",
  gap: "30px",
  flexWrap: "wrap",
};

const card = {
  background: "#fff",
  padding: "30px",
  width: "260px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const primaryBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const secondaryBtn = {
  ...primaryBtn,
  background: "#e5e7eb",
  color: "#000",
};
