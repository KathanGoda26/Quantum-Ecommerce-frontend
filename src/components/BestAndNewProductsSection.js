import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../utils/ProductCard";

const BestAndNewProductsSection = () => {
  const [activeTab, setActiveTab] = useState("bestSellers");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const endpoint =
        activeTab === "bestSellers"
          ? "http://localhost:5000/api/products?sort=popular&limit=8"
          : "http://localhost:5000/api/products?sort=new&limit=8";

      try {
        const { data } = await axios.get(endpoint);
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeTab]);

  return (
    <section style={styles.section}>
      <div style={styles.tabContainer}>
        <button
          style={styles.tabButton(activeTab === "bestSellers")}
          onClick={() => setActiveTab("bestSellers")}
        >
          Best Sellers
        </button>
        <button
          style={styles.tabButton(activeTab === "newArrivals")}
          onClick={() => setActiveTab("newArrivals")}
        >
          New Arrivals
        </button>
      </div>

      {loading ? (
        <div style={styles.loader}>Loading products...</div>
      ) : (
        <div style={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default BestAndNewProductsSection;

const styles = {
  section: {
    padding: "48px 16px",
    maxWidth: "1200px",
    margin: "0 auto",
    scrollSnapAlign: "start",
  },
  tabContainer: {
    display: "flex",
    marginBottom: "24px",
    gap: "8px",
    justifyContent: "center",
  },
  tabButton: (isActive) => ({
    padding: "12px 28px",
    fontWeight: 600,
    fontSize: "16px",
    borderRadius: "6px",
    backgroundColor: isActive ? "#00b090" : "#fff",
    color: isActive ? "#000" : "#00b090",
    cursor: "pointer",
    transition: "all 0.3s ease-in-out",
    boxShadow: isActive ? "0 2px 8px rgba(0, 0, 0, 0.2)" : "none",
    fontFamily: "Medium",
  }),
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
  loader: {
    textAlign: "center",
    fontSize: "16px",
    color: "#555",
    fontFamily: "Regular",
  },
};
