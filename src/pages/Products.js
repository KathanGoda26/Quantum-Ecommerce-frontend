import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../utils/ProductCard";
import { toast } from "react-toastify";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const PRODUCTS_PER_PAGE = 8;

const Products = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        setAllProducts(data);
      } catch (error) {
        console.error("Failed to fetch products", error);
        toast.error("Failed to fetch products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = allProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={styles.heading}>All Products</h2>

      {loading ? (
        <div style={styles.loader}>Loading...</div>
      ) : (
        <div style={styles.grid}>
          {paginatedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Stack
          spacing={2}
          sx={{
            padding: "12px",
            borderRadius: "10px",
            alignItems: "center",
            paddingTop: "50px"
          }}
        >
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, val) => setPage(val)}
            variant="outlined"
            shape="rounded"
            sx={{
              "& .MuiPaginationItem-root": {
                color: "inherit",
                "&.Mui-selected": {
                  backgroundColor: "#673ee6",
                },
                "&:hover": {
                  backgroundColor: "#673ee6",
                },
              },
            }}
          />
        </Stack>
      )}
    </div>
  );
};

export default Products;

const styles = {
  heading: {
    fontSize: "1.8rem",
    fontFamily: "Bold",
    marginBottom: "20px",
    paddingLeft: "2rem",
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
