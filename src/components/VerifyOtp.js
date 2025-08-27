import React, { useState } from "react";
import axios from "axios";
import { useTheme } from "../utils/themeContext";

const VerifyOtpPopup = ({ email, onClose }) => {
  const { theme } = useTheme();
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp || !password || !confirmPassword) {
      setMessage("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/verifyOtp", {
        email,
        otp,
        password,
      });

      alert(res.data.message || "Password reset successful");
      onClose();
    } catch (err) {
      setMessage(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/sendOtp", { email });
      alert("OTP resent to your email.");
    } catch (err) {
      alert("Failed to resend OTP.");
    }
  };

  const popupStyles = {
    backgroundColor: theme === "dark" ? "#000" : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    padding: "24px 20px",
    borderRadius: "8px",
    width: "100%",
    maxWidth: "380px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    border: "1px solid #fff",
    fontFamily: "Medium",
  };

  return (
    <div style={styles.overlay}>
      <div style={popupStyles}>
        <h2>Verify OTP</h2>
        {message && <p style={styles.error}>{message}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={styles.input}
          />

          <div style={styles.actions}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? "Verifying..." : "Reset Password"}
            </button>
          </div>

          <button type="button" onClick={handleResend} style={styles.resendBtn}>
            Resend OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOtpPopup;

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
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #fff",
    fontFamily: "Regular"
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  submitBtn: {
    backgroundColor: "#00b090",
    color: "#fff",
    padding: "10px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontFamily: "Regular",
  },
  cancelBtn: {
    backgroundColor: "inherit",
    padding: "10px 16px",
    border: "none",
    borderRadius: "4px",
    fontFamily: "Regular",
    cursor: "pointer",
    color: "inherit",
  },
  resendBtn: {
    backgroundColor: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "10px 16px",
    cursor: "pointer",
    fontFamily: "Regular",
  },
  error: {
    color: "red",
    fontSize: "13px",
    marginBottom: "10px",
    fontFamily: "Regular",
  },
};
