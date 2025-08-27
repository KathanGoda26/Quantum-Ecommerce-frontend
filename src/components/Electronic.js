import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../utils/ProductCard";

const Electronic = () => {
  const [electronicProducts, setElectronicProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => { 
      try {
        const { data } = await axios.get("http://localhost:5000/api/products?f_=electronic&limit=4");
        setElectronicProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching featured products", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={styles.section}>
      <h2 style={styles.heading}>Electronic Products</h2>

      {loading ? (
        <div style={styles.loader}>Loading...</div>
      ) : (
        <div style={styles.grid}>
          {electronicProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Electronic;

const styles = {
  section: {
    padding: "0 10px",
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
