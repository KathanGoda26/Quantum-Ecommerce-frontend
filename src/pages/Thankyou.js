import React from "react";
import { useNavigate } from "react-router-dom";

const Thankyou = () => {
  const navigate = useNavigate();

  return (
    <div style={{ ...styles.container, color: "inherit" }}>
      <div style={styles.card}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00b090"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={styles.icon}
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
        <h2 style={styles.heading}>Payment Successful!</h2>
        <p style={styles.text}>
          Thank you for your order. A confirmation has been sent to your email.
        </p>

        <button style={styles.button} onClick={() => navigate("/profile?tab=track") }>
          Track Order
        </button>
      </div>
    </div>
  );
};

export default Thankyou;

const styles = {
  container: {
    minHeight: "50vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Medium",
    padding: "4rem",
    transition: "background 0.3s",
  },
  card: {
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    maxWidth: "380px",
    width: "100%",
    transition: "background 0.3s, box-shadow 0.3s",
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    color: "inherit",
  },
  heading: {
    fontSize: "2rem",
    color: "#00b090",
    fontWeight: "700",
    marginBottom: "16px",
  },
  text: {
    fontSize: "1rem",
    color: "inherit",
    marginBottom: "24px",
  },
  button: {
    backgroundColor: "#00b090",
    color: "#000",
    border: "none",
    padding: "12px 24px",
    fontSize: "1rem",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.3s",
    fontFamily: "Medium",
    marginTop: "32px",
  },
  icon: {
    marginBottom: "20px",
  },
};
