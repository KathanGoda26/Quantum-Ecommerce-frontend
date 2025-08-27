import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../utils/ProductCard";
import { toast } from "react-toastify";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const PRODUCTS_PER_PAGE = 8;

const Search = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRating, setSelectedRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchInitialProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/search");
        setProducts(data);
        const categoryList = data
          .map((p) => p.category)
          .filter((c) => typeof c === "string" && c.trim() !== "");
        const uniqueCategories = ["All", ...new Set(categoryList)];
        setCategories(uniqueCategories);
        setLoading(false);
      } catch (error) {
        toast.error("Failed to fetch products");
        setLoading(false);
      }
    };
    fetchInitialProducts();
  }, []);

  const filteredProducts = products
    .filter((product) => {
      const categoryMatch =
        selectedCategory === "All" || product.category === selectedCategory;
      const ratingMatch = product.rating >= selectedRating;
      const priceMatch =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return categoryMatch && ratingMatch && priceMatch;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") return a.price - b.price;
      if (sortOrder === "desc") return b.price - a.price;
      return 0;
    });

  const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Search & Filter Products</h2>

      <div style={styles.filters}>
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setPage(1);
          }}
          style={styles.select}
          disabled={categories.length <= 1}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={selectedRating}
          onChange={(e) => {
            setSelectedRating(parseFloat(e.target.value));
            setPage(1);
          }}
          style={styles.select}
        >
          <option value={0}>All Ratings</option>
          {[5.0, 4.5, 4.0, 3.5, 3.0, 2.5, 2.0, 1.5, 1.0, 0.5].map((r) => (
            <option key={r} value={r}>
              {r.toFixed(1)} ★ & up
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min ₹"
          value={priceRange[0]}
          onChange={(e) =>
            setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])
          }
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Max ₹"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], parseInt(e.target.value) || 100000])
          }
          style={{
            ...styles.input,
          }}
        />

        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setPage(1);
          }}
          style={styles.select}
        >
          <option value="">Sort by Price</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      {loading ? (
        <div style={styles.loader}>Loading...</div>
      ) : (
        <>
          <div style={styles.grid}>
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <p>No matching products found.</p>
            )}
          </div>

          {totalPages > 1 && (
            <Stack
              spacing={2}
              sx={{
                padding: "50px",
                borderRadius: "10px",
                alignItems: "center",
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
        </>
      )}
    </div>
  );
};

export default Search;

const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    background: "inherit",
  },
  heading: {
    fontSize: "1.8rem",
    fontFamily: "Bold",
    marginBottom: "20px",
    color: "inherit",
  },
  filters: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },
  select: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    fontFamily: "Regular",
  },
  input: {
    padding: "10px",
    width: "120px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontFamily: "Regular",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    fontFamily: "Regular",
  },
  loader: {
    textAlign: "center",
    fontSize: "1.2rem",
    padding: "20px",
    fontFamily: "Regular",
  },
};
