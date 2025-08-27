import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
  FaEnvelope,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.leftSection}>
          <h2 style={styles.brand}>Quantum Ecommerce</h2>
          <div style={styles.socialIcons}>
            <FaInstagram style={styles.icon} />
            <FaFacebookF style={styles.icon} />
            <FaYoutube style={styles.icon} />
            <FaXTwitter style={styles.icon} />
          </div>
        </div>

        <div style={styles.rightSection}>
          <div style={styles.linksRow}>
            <a href="/" style={styles.link}>Home</a>
            <a href="/about" style={styles.link}>About</a>
            <a href="/products" style={styles.link}>Products</a>
            <a href="/blog" style={styles.link}>Blog</a>
            <a href="/newsletter" style={styles.link}>Newsletter</a>
            <a href="/login" style={styles.link}>Login</a>
            <a href="/register" style={styles.link}>Register</a>
          </div>
        </div>
      </div>
      
      <div style={styles.bottomSection}>
        <div style={styles.bottomLeft}>
          <p style={styles.copyright}>© 2025 Quantum Ecommerce</p>
          <div style={styles.legalLinks}>
            <a href="/terms" style={styles.legalLink}>Terms</a>
            <a href="/privacy" style={styles.legalLink}>Privacy</a>
            <a href="/cookies" style={styles.legalLink}>Cookies</a>
          </div>
        </div>
        
        <div style={styles.bottomRight}>
          <p style={styles.email}>
            <FaEnvelope style={styles.emailIcon} />
            kathangoda123@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const styles = {
  footer: {
    color: "inherit",
    padding: "40px 20px 20px",
    fontFamily: "Medium",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    boxShadow: "0 4px 25px rgba(0, 0, 0, 0.1)",
    borderTop: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "40px",
    marginBottom: "30px",
    "@media (max-width: 768px)": {
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      gap: "30px",
    },
  },
  leftSection: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    flexShrink: 0,
    "@media (max-width: 768px)": {
      alignItems: "center",
    },
  },
  rightSection: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-end",
    "@media (max-width: 768px)": {
      justifyContent: "center",
    },
  },
  brand: {
    fontSize: "1.8rem",
    color: "inherit",
    margin: 0,
    fontFamily: "Bold",
  },
  socialIcons: {
    display: "flex",
    gap: "15px",
    "@media (max-width: 480px)": {
      gap: "20px",
    },
  },
  icon: {
    fontSize: "20px",
    color: "#00b090",
    cursor: "pointer",
    transition: "color 0.3s",
    "@media (max-width: 480px)": {
      fontSize: "24px",
    },
  },
  linksRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    justifyContent: "flex-end",
    "@media (max-width: 768px)": {
      justifyContent: "center",
      gap: "20px",
    },
    "@media (max-width: 480px)": {
      flexDirection: "column",
      gap: "15px",
    },
  },
  link: {
    color: "inherit",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontFamily: "Regular",
    transition: "color 0.3s",
    whiteSpace: "nowrap",
  },
  bottomSection: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "20px",
    borderTop: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    "@media (max-width: 768px)": {
      flexDirection: "column",
      gap: "15px",
      textAlign: "center",
    },
  },
  bottomLeft: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    "@media (max-width: 768px)": {
      alignItems: "center",
    },
  },
  bottomRight: {
    display: "flex",
    alignItems: "center",
  },
  copyright: {
    fontSize: "0.85rem",
    color: "inherit",
    margin: 0,
    fontFamily: "Medium",
  },
  legalLinks: {
    display: "flex",
    gap: "15px",
    "@media (max-width: 768px)": {
      justifyContent: "center",
    },
  },
  legalLink: {
    color: "inherit",
    textDecoration: "none",
    fontSize: "0.85rem",
    fontFamily: "Regular",
    opacity: 0.8,
    transition: "opacity 0.3s",
  },
  email: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "0.85rem",
    color: "inherit",
    margin: 0,
    fontFamily: "Regular",
  },
  emailIcon: {
    fontSize: "14px",
  },
};