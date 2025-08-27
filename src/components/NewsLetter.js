import React, { useState } from "react";
import { toast } from "react-toastify"

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes("@")) {
      toast.warn("Please enter a valid email address.");
      return;
    }

    console.log("Subscribed email:", email);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Stay Updated</h2>
        <p style={styles.subtext}>
          Subscribe to get the latest news and exclusive offers.
        </p>

        <form style={styles.form} onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Subscribe
          </button>
        </form>

        {submitted && <div style={styles.success}>Thanks for subscribing!</div>}
      </div>
    </section>
  );
};

export default NewsletterSection;

const styles = {
  section: {
    textAlign: "center",
    width: "100%",
    paddingBottom: "3rem",
  },
  container: {
    maxWidth: "600px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "2rem",
    fontFamily: "Medium",
    color: "inherit",
    marginBottom: "16px",
  },
  subtext: {
    fontSize: "16px",
    color: "inherit",
    marginBottom: "24px",
    fontFamily: "Regular",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "12px",
    marginTop: "12px",
  },
  input: {
    padding: "5px 20px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    width: "250px",
    minWidth: "200px",
    outline: "none",
    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)",
    fontFamily: "Regular",
  },
  button: {
    padding: "12px 20px",
    color: "#000",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontFamily: "Medium",
    backgroundColor: "#00b090",
  },
  success: {
    fontSize: "16px",
    marginTop: "16px",
    fontFamily: "Regular",
  },
};
