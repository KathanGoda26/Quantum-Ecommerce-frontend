import React from "react";
import { FaShippingFast, FaStar, FaSyncAlt, FaHeadset } from "react-icons/fa";   
import CardSwap, { Card } from "../animations/CardSwap";

const WhyChooseUsSection = () => {
  return (
    <section style={styles.section}>
      <div style={styles.cardShell}>
        <div style={styles.container}>
          <div style={styles.leftContent}>
            <h2 style={styles.heading}>Why Choose Us</h2>
            <p style={styles.subtitle}>
              Experience the difference with our premium services
            </p>
          </div>
          <div style={styles.rightContent}>
            <div style={styles.overflowFrame}>
              <div style={styles.offsetWrap}>
                <CardSwap
                  width={400}
                  height={420}
                  cardDistance={60}
                  verticalDistance={60}
                  delay={3000}
                  pauseOnHover={false}
                >
                  <Card style={styles.card}>
                    <div style={styles.cardContent}>
                      <FaShippingFast size={40} color="#fff" />
                      <h3 style={styles.cardTitle}>Free Shipping</h3>
                      <p style={styles.cardText}>
                        Enjoy free delivery on all orders without any minimum cart value.
                      </p>
                    </div>
                  </Card>
                  <Card style={styles.card}>
                    <div style={styles.cardContent}>
                      <FaStar size={40} color="#fff" />
                      <h3 style={styles.cardTitle}>Premium Quality</h3>
                      <p style={styles.cardText}>
                        We provide only the best, verified, and quality-checked products.
                      </p>
                    </div>
                  </Card>
                  <Card style={styles.card}>
                    <div style={styles.cardContent}>
                      <FaSyncAlt size={40} color="#fff" />
                      <h3 style={styles.cardTitle}>Easy Returns</h3>
                      <p style={styles.cardText}>
                        30-day hassle-free returns on eligible products—no questions asked.
                      </p>
                    </div>
                  </Card>
                  <Card style={styles.card}>
                    <div style={styles.cardContent}>
                      <FaHeadset size={40} color="#fff" />
                      <h3 style={styles.cardTitle}>24/7 Support</h3>
                      <p style={styles.cardText}>
                        Our customer support team is here for you round the clock.
                      </p>
                    </div>
                  </Card>
                </CardSwap>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    minHeight: "100vh",
    padding: "40px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cardShell: {
    width: "90%",
    minHeight: "420px",
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    boxShadow: "0 6px 10px rgba(0,0,0,0.25)",
    borderRadius: "18px",
    paddingLeft: "30px",
    overflow: "hidden",
  },
  container: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "60px",
  },
  leftContent: {
    flex: 1,
    maxWidth: "520px",
  },
  rightContent: {
    flex: 1,
    display: "flex",
    position: "relative",
    minHeight: "420px",
  },
  overflowFrame: {
    position: "relative",
    width: "100%",
    height: 420,
    overflow: "hidden",
  },
  offsetWrap: {
    position: "absolute",
    right: "-50px",
    top: "30%",
    transform: "translateX(-30%)",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "10px",
    fontFamily: "Bold",
    lineHeight: 1.2,
    color: "inherit",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "inherit",
    opacity: 0.8,
    fontFamily: "Regular",
    lineHeight: 1.6,
  },
  card: {
    display: "flex",
    padding: "40px",
    textAlign: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "1px solid #000",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },
  cardContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
  },
  cardTitle: {
    fontSize: "1.5rem",
    margin: 0,
    fontFamily: "Medium",
    color: "#fff",
  },
  cardText: {
    fontSize: "1rem",
    margin: 0,
    fontFamily: "Regular",
    color: "#fff",
    opacity: 0.9,
    lineHeight: 1.5,
  },
};

export default WhyChooseUsSection;
