import React, { useState } from "react";
import axios from "axios";
import VerifyOtp from "./VerifyOtp";
import { toast } from "react-toastify";
import { useTheme } from "../utils/themeContext";

const ForgotPasswordPopup = ({ onClose }) => {
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [showOtpPopup, setShowOtpPopup] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await axios.post("http://localhost:5000/api/auth/sendOtp", { email });
      toast.success("OTP sent to your email.");
      setShowOtpPopup(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send OTP.");
    } finally {
      setSending(false);
    }
  };

  const popupStyle = {
    backgroundColor: theme === "dark" ? "#000" : "#fff",
    color: theme === "dark" ? "#f5f5f5" : "#222",
    padding: "24px 20px",
    borderRadius: "8px",
    width: "100%",
    maxWidth: "360px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    fontFamily: "Medium",
    border: "1px solid #fff",
  };

  return (
    <>
      <div style={styles.overlay}>
        <div style={popupStyle}>
          <h3 style={styles.heading}>Forgot Password</h3>
          <form onSubmit={handleSendOtp}>
            <input
              type="email"
              placeholder="Enter your registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <div style={styles.actions}>
              <button type="button" onClick={onClose} style={styles.cancelBtn}>
                Cancel
              </button>
              <button type="submit" style={styles.sendBtn} disabled={sending}>
                {sending ? "Sending..." : "Send OTP"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showOtpPopup && (
        <VerifyOtp
          email={email}
          onClose={() => {
            setShowOtpPopup(false);
            onClose();
          }}
        />
      )}
    </>
  );
};

export default ForgotPasswordPopup;

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  heading: {
    color: "inherit",
    backgroundColor: "inherit",
  },
  input: {
    width: "90%",
    padding: "10px 12px",
    borderRadius: "5px",
    border: "1px solid #fff",
    marginBottom: "10px",
    fontFamily: "Regular",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  sendBtn: {
    backgroundColor: "#00b090",
    color: "#000",
    padding: "10px 16px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    fontFamily: "Medium",
  },
  cancelBtn: {
    backgroundColor: "#fff",
    color: "#000",
    padding: "10px 16px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    fontFamily: "Regular",
  },
};
