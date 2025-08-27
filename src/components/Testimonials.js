import React from "react";
import { FaStar } from "react-icons/fa";

const TestimonialsSection = ({ testimonials }) => {
  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>What Our Customers Say</h2>
      <div style={styles.grid}>
        {testimonials.slice(0, 5).map((review, idx) => (
          <div key={idx} style={styles.card}>
            <div style={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  color={i < review.rating ? "#00b090" : "#e5e7eb"}
                />
              ))}
            </div>
            <p style={styles.comment}>{review.comment}</p>
            <p style={styles.name}>— {review.user?.name || "User"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;

const styles = {
  wrapper: {
    padding: "40px",
    background: "inherit",
    fontFamily: "Regular",
  },
  heading: {
    fontSize: "1.8rem",
    marginBottom: "30px",
    fontFamily: "Bold",
    paddingLeft: "0.6rem",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
  card: {
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  stars: {
    marginBottom: "8px",
  },
  comment: {
    fontSize: "1rem",
    color: "inherit",
    marginBottom: "12px",
  },
  name: {
    fontWeight: "500",
    color: "inherit",
  },
};
