import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../utils/authContext";
import { useNavigate } from "react-router-dom";
import ForgotPassword from "../components/ForgotPassword";
import { toast } from "react-toastify";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [showForgotPopup, setShowForgotPopup] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );
      login({ ...res.data.user, token: res.data.token });
      toast.success("Login successful");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleOtpSent = (email) => {
    setShowForgotPopup(false);
    navigate("/verifyOtp", { state: { email } });
  };

  return (
    <div style={style.authContainer}>
      <h2 style={style.authTitle}>Login</h2>
      <form onSubmit={handleSubmit} style={style.authCard}>
        <input
          name="email"
          placeholder="Email"
          type="email"
          onChange={handleChange}
          required
          style={style.authInput}
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          onChange={handleChange}
          required
          style={style.authInput}
        />
        <div style={style.linkContainer}>
          <span
            onClick={() => setShowForgotPopup(true)}
            style={{ ...style.linkText, cursor: "pointer" }}
          >
            Forgot Password?
          </span>
        </div>
        <button type="submit" style={style.authBtn} disabled={isLoggingIn}>
          {isLoggingIn ? "Logging in..." : "Login"}
        </button>
        <div style={style.linkContainer}>
          <span style={style.text}>Don’t have an account? </span>
          <span
            style={{ ...style.linkText, cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </div>
      </form>

      {showForgotPopup && (
        <ForgotPassword
          onClose={() => setShowForgotPopup(false)}
          onOtpSent={handleOtpSent}
        />
      )}
    </div>
  );
};

export default Login;

const style = {
  authContainer: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    padding: "3rem 0 8rem 0",
  },
  authCard: {
    background: "inherit",
    padding: "24px 20px",
    borderRadius: "8px",
    width: "100%",
    maxWidth: "340px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    border: "1px solid #fff",
  },
  authTitle: {
    textAlign: "center",
    marginBottom: "16px",
    color: "inherit",
    fontFamily: "Medium",
    fontSize: "1.4rem",
    letterSpacing: "0.5px",
  },
  authInput: {
    padding: "12px 16px",
    border: "1px solid #fff",
    borderRadius: "4px",
    fontSize: "14px",
    fontFamily: "Regular",
    color: "inherit",
    background: "inherit",
  },
  authBtn: {
    width: "100%",
    padding: "12px 16px",
    border: "none",
    borderRadius: "4px",
    background: "#00b090",
    color: "#000",
    fontSize: "14px",
    cursor: "pointer",
    transition: "background 0.3s",
    fontFamily: "Regular",
  },
  linkContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "8px",
  },
  linkText: {
    color: "#00b090",
    textDecoration: "none",
    fontSize: "14px",
    fontFamily: "Regular",
  },
  text: {
    fontSize: "14px",
    color: "inherit",
    fontFamily: "Regular",
  },
};
