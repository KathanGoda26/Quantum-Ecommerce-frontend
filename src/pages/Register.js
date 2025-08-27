import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      toast.success("Registration successful");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={style.authContainer}>
      <h2 style={style.authTitle}>Register</h2>
      <form onSubmit={handleSubmit} style={style.authCard}>
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
          style={style.authInput}
        />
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
        <button type="submit" style={style.authBtn}>
          Register
        </button>
        <div style={style.linkContainer}>
          <span style={style.text}>Already have an account? </span>
          <Link to="/login" style={style.linkText}>
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;

const style = {
  authContainer: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    padding: "3rem 0 8rem 0",
  },
  authCard: {
    background: "inherit",
    padding: "24px 20px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    width: "100%",
    maxWidth: "340px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    border: "1px solid #fff",
  },
  authTitle: {
    fontFamily: "Medium",
  },
  authInput: {
    padding: "12px 16px",
    border: "1px solid #eee",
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
    fontFamily: "Medium",
  },
  text: {
    fontSize: "14px",
    color: "inherit",
    fontFamily: "Regular",
  },
};
