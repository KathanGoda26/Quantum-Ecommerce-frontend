import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const DealsAndDiscountsSection = () => {
  const [electronicsIndex, setElectronicsIndex] = useState(0);
  const [clothingIndex, setClothingIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 760);
  const handleResize = () => setIsMobile(window.innerWidth <= 760);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navigate = useNavigate();

  const carouselImagesElectronics = [
  "http://localhost:5000/uploads/1755496212543-phone.jpg",
  "http://localhost:5000/uploads/1755496348805-bluetooth-earbuds.jpg",
  "http://localhost:5000/uploads/1755496571236-tablet.jpg",
  "http://localhost:5000/uploads/1755496825477-digital-camera.jpg",
];

const carouselImagesClothing = [
  "http://localhost:5000/uploads/1755497653683-cotton.avif",
  "http://localhost:5000/uploads/1755497049927-bodycon.avif",
  "http://localhost:5000/uploads/1755496598645-smart-watch.jpg",
  "http://localhost:5000/uploads/1755497480562-running.webp",
];


  useEffect(() => {
    const electronicsInterval = setInterval(() => {
      setElectronicsIndex(
        (prev) => (prev + 1) % carouselImagesElectronics.length
      );
    }, 2500);

    const clothingInterval = setInterval(() => {
      setClothingIndex((prev) => (prev + 1) % carouselImagesClothing.length);
    }, 2500);

    return () => {
      clearInterval(electronicsInterval);
      clearInterval(clothingInterval);
    };
  }, [carouselImagesElectronics.length, carouselImagesClothing.length]);

  return (
    <div style={styles.section}>
      <div>
        <h2 style={styles.heading}>Deals & Discounts</h2>
      </div>
      
      {!isMobile ? (
        <div style={styles.gridContainer}>
          <div
            style={{
              ...styles.cardLarge,
              backgroundColor: "#feeb9d",
              backgroundImage: "url('http://localhost:5000/uploads/1755674687850-shoe.png')",
              backgroundSize: "400px",
              backgroundPosition: "75% center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div style={styles.cardContent}>
              <h3 style={styles.bannerTitle}>GET UP TO 50% OFF</h3>
              <button style={styles.ctaButton}>Get Discounts</button>
            </div>
          </div>

          <div style={styles.productCardOverlay}>
            <img
              src={carouselImagesElectronics[electronicsIndex]}
              alt="Electronics"
              style={styles.carouselImage}
            />
            <button
              style={styles.shopButton}
              onClick={() => navigate("/search")}
            >
              Shop Electronics
            </button>
          </div>

          <div style={styles.productCardOverlay}>
            <img
              src={carouselImagesClothing[clothingIndex]}
              alt="Clothing"
              style={styles.carouselImage}
            />
            <button 
              style={styles.shopButton}
              onClick={() => navigate("/search")}
            >
              Shop Clothing
            </button>
          </div>

          <div
            style={{
              ...styles.cardLarge,
              backgroundColor: "#a8e4c9ff",
              backgroundImage: "url('http://localhost:5000/uploads/1755674798304-laptop.png')",
              backgroundSize: "340px",
              backgroundPosition: "75% center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div style={styles.cardContent}>
              <h3 style={styles.bannerTitle}>Winter's Weekend</h3>
              <button style={styles.ctaButton}>Avail Offer</button>
            </div>
          </div>
        </div>
      ) : (
        <div style={styles.mobileContainer}>
          <div
            style={{
              ...styles.mobileCardLarge,
              backgroundColor: "#feeb9d",
              backgroundImage: "url('/images/shoe.png')",
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              
            }}
          >
            <div style={styles.cardContent}>
              <h3 style={styles.bannerTitle}>GET UP TO 50% OFF</h3>
              <button style={styles.ctaButton}>Get Discounts</button>
            </div>
          </div>

          <div style={styles.mobileProductCardOverlay}>
            <img
              src={carouselImagesElectronics[electronicsIndex]}
              alt="Electronics"
              style={styles.carouselImage}
            />
            <button
              style={styles.shopButton}
              onClick={() => navigate("/search")}
            >
              Shop Electronics
            </button>
          </div>

          <div style={styles.mobileProductCardOverlay}>
            <img
              src={carouselImagesClothing[clothingIndex]}
              alt="Clothing"
              style={styles.carouselImage}
            />
            <button
              style={styles.shopButton}
              onClick={() => navigate("/search")}
            >
              Shop Clothing
            </button>
          </div>

          <div
            style={{
              ...styles.mobileCardLarge,
              backgroundColor: "#a8e4c9ff",
              backgroundImage: "url('/images/laptop.png')",
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div style={styles.cardContent}>
              <h3 style={styles.bannerTitle}>Winter's Weekend</h3>
              <button style={styles.ctaButton}>Avail Offer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  section: {
    padding: "40px 55px",
  },
  heading: {
    fontSize: "2rem",
    fontFamily: "Bold",
    marginBottom: "24px",
    color: "inherit",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  cardLarge: {
    gridColumn: "span 2",
    display: "flex",
    alignItems: "center",
    borderRadius: "16px",
    overflow: "hidden",
    position: "relative",
    height: "200px",
    padding: "20px",
  },
  productCardOverlay: {
    position: "relative",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    height: "240px",
  },
  mobileContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  mobileCardLarge: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    borderRadius: "16px",
    overflow: "hidden",
    position: "relative",
    height: "150px",
    padding: "20px",
  },
  mobileProductCardOverlay: {
    position: "relative",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    height: "200px",
  },
  cardContent: {
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "12px",
    maxWidth: "60%",
  },
  bannerTitle: {
    fontSize: "18px",
    color: "#000",
    marginBottom: "10px",
    fontFamily: "Bold",
  },
  ctaButton: {
    backgroundColor: "#00b090",
    color: "#000",
    padding: "10px 16px",
    borderRadius: "12px",
    border: "none",
    fontFamily: "Medium",
    fontSize: "14px",
    cursor: "pointer",
  },
  carouselImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "16px",
  },
  shopButton: {
    position: "absolute",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#00b090",
    color: "#000",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    fontSize: "14px",
    fontFamily: "Medium",
    cursor: "pointer",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },
};

export default DealsAndDiscountsSection;