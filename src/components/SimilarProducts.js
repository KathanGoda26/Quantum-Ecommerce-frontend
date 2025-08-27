import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../utils/ProductCard";

const SimilarProducts = () => {
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSimilar = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await axios.get("http://localhost:5000/api/products?f_=similar&limit=4");
        setSimilarProducts(data);
      } catch (error) {
        console.error("Error fetching similar products", error);
        setError("Failed to load similar products");
        setSimilarProducts([]); 
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchSimilar, 100);
    
    return () => clearTimeout(timeoutId);
  }, []);

  if (error) {
    return (
      <div style={styles.section}>
        <h2 style={styles.heading}>Similar Products</h2>
        <div style={styles.error}>Unable to load similar products</div>
      </div>
    );
  }

  return (
    <div style={styles.section}>
      <h2 style={styles.heading}>Similar Products</h2>

      {loading ? (
        <div style={styles.loader}>Loading similar products...</div>
      ) : similarProducts.length > 0 ? (
        <div style={styles.grid}>
          {similarProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div style={styles.noProducts}>No similar products found</div>
      )}
    </div>
  );
};

export default SimilarProducts;

const styles = {
  section: {
    padding: "10px 10px",
    scrollSnapAlign: "start",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
    fontFamily: "Medium",
    paddingLeft: "2rem"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
  viewAllBtn: {
    padding: "10px 20px",
    backgroundColor: "#00b090",
    color: "#000",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "1rem",
    fontFamily: "Medium",
  },
  loader: {
    textAlign: "center",
    fontSize: "1.2rem",
    padding: "20px",
    fontFamily: "Regular",
  },
  error: {
    textAlign: "center",
    fontSize: "1.2rem",
    padding: "20px",
    fontFamily: "Regular",
    color: "#e74c3c",
  },
  noProducts: {
    textAlign: "center",
    fontSize: "1.2rem",
    padding: "20px",
    fontFamily: "Regular",
    color: "#7f8c8d",
  },
};
