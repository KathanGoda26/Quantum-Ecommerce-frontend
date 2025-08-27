import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../utils/ProductCard";

const Clothing = () => {
  const [clothingProducts, setClothingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => { 
      try {
        const { data } = await axios.get("http://localhost:5000/api/products?c_=clothing&limit=4");
        setClothingProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching featured products", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={styles.section}>
      <h2 style={styles.heading}>Clothing Products</h2>

      {loading ? (
        <div style={styles.loader}>Loading...</div>
      ) : (
        <div style={styles.grid}>
          {clothingProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Clothing;

const styles = {
  section: {
    padding: "0 10px",
    marginTop: "60px",
    marginBottom: "60px",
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
  loader: {
    textAlign: "center",
    fontSize: "1.2rem",
    padding: "20px",
    fontFamily: "Regular",
  },
};
