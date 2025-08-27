import React, { useState, useEffect } from "react";
import axios from "axios";
import TestimonialsSection from "../components/Testimonials";

const AboutUsPage = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/reviews/all"
        );
        setTestimonials(data);
      } catch (error) {
        console.error("Failed to fetch testimonials", error);
      }
    };

    fetchTestimonials();
  }, []);
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.heading}>About Us</h1>
      <p style={styles.intro}>
        Welcome to our ecommerce platform — where quality meets convenience.
        Founded in 2024, our mission is to simplify online shopping by offering
        handpicked, reliable, and affordable products to every home in India.
      </p>

      <h2 style={styles.subheading}>Our Vision</h2>
      <p style={styles.paragraph}>
        We believe in creating a marketplace that goes beyond transactions — we
        focus on building trust. Our platform is designed for speed, simplicity,
        and satisfaction.
      </p>

      <h2 style={styles.subheading}>Our Team</h2>
      <div style={styles.teamGrid}>
        <div style={styles.memberCard}>
          <img
            src="https://i.pravatar.cc/150?img=1"
            alt="Kathan"
            style={styles.avatar}
          />
          <h3 style={styles.memberName}>Kathan Goda</h3>
          <p style={styles.memberRole}>Founder & Developer</p>
        </div>
        <div style={styles.memberCard}>
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Anjali"
            style={styles.avatar}
          />
          <h3 style={styles.memberName}>Anjali Mehta</h3>
          <p style={styles.memberRole}>Head of Design</p>
        </div>
        <div style={styles.memberCard}>
          <img
            src="https://i.pravatar.cc/150?img=22"
            alt="Ravi"
            style={styles.avatar}
          />
          <h3 style={styles.memberName}>Ravi Sharma</h3>
          <p style={styles.memberRole}>Operations Manager</p>
        </div>

        <div>
          <TestimonialsSection testimonials={testimonials} />
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;

const styles = {
  wrapper: {
    padding: "40px",
    background: "inherit",
    fontFamily: "Regular",
  },
  heading: {
    fontSize: "2rem",
    textAlign: "center",
    marginBottom: "30px",
    fontFamily: "Bold",
  },
  intro: {
    fontSize: "1.1rem",
    textAlign: "center",
    marginBottom: "30px",
    color: "inherit",
  },
  subheading: {
    fontSize: "1.4rem",
    marginTop: "30px",
    marginBottom: "10px",
    color: "inherit",
  },
  paragraph: {
    fontSize: "1rem",
    color: "inherit",
    marginBottom: "20px",
  },
  teamGrid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "30px",
  },
  memberCard: {
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "10px",
    width: "220px",
    textAlign: "center",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  avatar: {
    width: "80px",
    borderRadius: "50%",
    marginBottom: "10px",
  },
  memberName: {
    fontWeight: "600",
    fontSize: "1.1rem",
  },
  memberRole: {
    color: "inherit",
  },
};
