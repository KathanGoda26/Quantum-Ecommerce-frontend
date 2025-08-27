import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import Star from "../components/Star";
import { motion, useMotionValue, useSpring } from "framer-motion";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(0, { stiffness: 100, damping: 30, mass: 2 });
  const rotateY = useSpring(0, { stiffness: 100, damping: 30, mass: 2 });
  const scale = useSpring(1, { stiffness: 100, damping: 10 });
  const opacity = useSpring(0);

  const handleViewDetails = () => {
  if (!product || !product._id) {
    alert("Product ID is missing. Cannot navigate to product details.");
    return;
  }
  navigate(`/product/${product._id}`);
};


  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    
    rotateX.set((-offsetY / (rect.height / 2)) * 12); 
    rotateY.set((offsetX / (rect.width / 2)) * 12);
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    scale.set(1.1);
    opacity.set(1);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    opacity.set(0);
  };

  return (    
    <div
      ref={ref}
      style={{
        position: "relative",
        width: "280px",
        height: "350px",
        perspective: "800px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          ...styles.card,
          ...(isHovered ? styles.hoverCard : {}),
          width: "100%",
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          scale,
        }}
      >
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name || "Product"}
          style={styles.image}
        />

        <div style={styles.content}>
          <div style={styles.header}>
            <Star rating={product.rating || 4.5} size={16} />
            <span style={styles.rating}>
              {(product.rating || 4.5).toFixed(1)}
            </span>
          </div>

          <div style={styles.footer}>
            <div>
              <h3 style={styles.name}>{product.name || "Product Name"}</h3>
              <p style={styles.price}>
                ₹{product.price?.toLocaleString("en-IN") || "N/A"}
              </p>
            </div>

            <button style={styles.detailsBtn} onClick={handleViewDetails} aria-label="View details">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{
          pointerEvents: "none",
          position: "absolute",
          left: 0,
          top: 0,
          borderRadius: "4px",
          backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
          backdropFilter: "blur(0.1px)",
          WebkitBackdropFilter: "blur(0.1px)",
          padding: "4px 10px",
          fontSize: "10px",
          color: "inherit",
          opacity,
          zIndex: 3,
          x,
          y,
        }}
      >
        {product.name}
      </motion.div>
    </div>
  );
};

export default ProductCard;

const styles = {
  card: {
    width: "280px",
    minHeight: "100px",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  hoverCard: {
    cursor: "pointer",
    boxShadow: "0 10px 16px rgba(0, 0, 0, 0.3)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "16px",
    gap: "12px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontFamily: "Medium",
  },
  rating: {
    color: "inherit",
    fontSize: "1rem",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: "1.1rem",
    color: "inherit",
    margin: "0 0 4px",
    fontFamily: "Bold",
  },
  price: {
    fontSize: "1rem",
    color: "inherit",
    margin: 0,
    fontFamily: "Medium",
  },
  detailsBtn: {
    background: "#00b090",
    border: "none",
    borderRadius: "50%",
    padding: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#000",
  },
};