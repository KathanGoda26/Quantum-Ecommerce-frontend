import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../utils/authContext";
import axios from "axios";
import { toast } from "react-toastify";
import Star from "../components/Star";
import SimilarProducts from "../components/SimilarProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({
    comment: "",
    rating: 0,
  });

  useEffect(() => {
    const fetchProductAndReviews = async () => {
      try {
        const productRes = await axios.get(
          `http://localhost:5000/api/products/${id}`
        );
        const reviewRes = await axios.get(
          `http://localhost:5000/api/reviews/${id}/reviews`
        );
        setProduct(productRes.data);
        setReviews(reviewRes.data);
      } catch (error) {
        console.error("Failed to fetch product or reviews", error);
      }
    };
    fetchProductAndReviews();
  }, [id]);

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(2)
      : product?.rating?.toFixed(2);

  const handleAddToCart = () => {
    const cartKey = user ? `cart_${user.email}` : "cart_guest";
    const latestCart = JSON.parse(localStorage.getItem(cartKey) || "[]");

    const existingIndex = latestCart.findIndex((item) => item._id === product._id);
    if (existingIndex !== -1) {
      latestCart[existingIndex].quantity =
        (latestCart[existingIndex].quantity || 1) + 1;
    } else {
      latestCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(latestCart));
    toast.success(`${product.name} added to cart`);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleSubmitReview = async () => {
    if (!newReview.comment || newReview.rating === 0) {
      toast.warning("Please provide a comment and rating.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `http://localhost:5000/api/reviews/${id}/reviews`,
        newReview,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updated = await axios.get(
        `http://localhost:5000/api/reviews/${id}/reviews`
      );
      setReviews(updated.data);
      setNewReview({ comment: "", rating: 0 });
      toast.success("Review submitted!");
    } catch (error) {
      toast.error("Failed to submit review");
    }
  };

  if (!product) {
    return (
      <div style={styles.container}>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate(-1)} style={styles.button}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.flexWrapper}>
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name || "Product"}
          style={styles.image}
        />

        <div style={styles.infoBox}>
          <h2 style={styles.title}>{product.name}</h2>
          <p style={styles.description}>{product.description}</p>
          <div style={{ display: "flex", flexDirection: "row", gap: "30px" }}>
            <h3 style={styles.category}>Category: {product.category}</h3>
            <h3 style={styles.brand}>Brand: {product.brand}</h3>
          </div>
          <h3 style={styles.price}>₹{product.price.toLocaleString()}</h3>
          <div style={styles.rating}>
            <Star rating={parseFloat(avgRating).toFixed(1)} size={20} /> (
            {parseFloat(avgRating).toFixed(1)}/5)
          </div>

          <div style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
            <div style={styles.buttonGroup}>
              <button
                onClick={handleAddToCart}
                style={styles.addToCart}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? "Unavailable" : "Add to Cart"}
              </button>
            </div>
            <p style={styles.stock}>
              {product.stock === 0 ? (
                <span className="text-red-500 font-semibold">Out of Stock</span>
              ) : product.stock <= 5 ? (
                <span className="text-yellow-500 font-semibold">
                  Low Stock ({product.stock} left)
                </span>
              ) : (
                <span className="text-green-600">In Stock</span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div style={styles.reviewSection}>
        <h3>Reviews</h3>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((rev, idx) => (
            <div key={idx} style={styles.reviewCard}>
              <div style={styles.reviewRating}>
                <Star rating={rev.rating} size={18} />
              </div>
              <p>{rev.comment}</p>
            </div>
          ))
        )}

        {user && (
          <div style={styles.reviewForm}>
            <h4>Write a Review</h4>
            <input
              type="textbox"
              placeholder="Your review...."
              value={newReview.comment}
              onChange={(e) =>
                setNewReview({ ...newReview, comment: e.target.value })
              }
              style={styles.input}
            />
            <div style={styles.starContainer}>
              {[1, 2, 3, 4, 5].map((star) => {
                const full = star <= newReview.rating;
                const half = !full && star - 0.5 <= newReview.rating;
                return (
                  <span
                    key={star}
                    style={{
                      fontSize: "24px",
                      color: full || half ? "#00b090" : "#d1d5db",
                      cursor: "pointer",
                      marginRight: "4px",
                      position: "relative",
                    }}
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setNewReview({ ...newReview, rating: star - 0.5 });
                    }}
                  >
                    ★
                    {half && (
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          width: "50%",
                          overflow: "hidden",
                          color: "#00b090",
                        }}
                      >
                        ★
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
            <button onClick={handleSubmitReview} style={styles.submitBtn}>
              Submit Review
            </button>
          </div>
        )}
      </div>
      <SimilarProducts />
    </div>
  );
};

export default ProductDetails;

const styles = {
  container: {
    margin: "20px",
    padding: "30px",
    background: "inherit",
    borderRadius: "12px",
  },
  flexWrapper: {
    display: "flex",
    flexDirection: "row",
    gap: "40px",
    flexWrap: "wrap",
  },
  image: {
    width: "100%",
    maxWidth: "500px",
    height: "400px",
    objectFit: "cover",
    borderRadius: "12px",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
  },
  infoBox: {
    flex: 1,
    minWidth: "300px",
  },
  title: {
    fontSize: "2rem",
    fontFamily: "Bold",
    color: "inherit",
    marginBottom: "10px",
  },
  category: {
    fontSize: "15px",
    fontFamily: "Regular",
  },
  brand: {
    fontSize: "15px",
    fontFamily: "Regular",
  },
  price: {
    fontSize: "1.6rem",
    fontFamily: "Bold",
    color: "inherit",
    marginTop: "10px",
  },
  stock: {
    fontSize: "1rem",
    fontFamily: "Regular",
  },
  rating: {
    fontSize: "1rem",
    fontFamily: "Regular",
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  description: {
    fontSize: "1rem",
    lineHeight: "1.6",
    marginBottom: "20px",
    fontFamily: "Regular",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  addToCart: {
    backgroundColor: "#00b090",
    color: "#000",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontFamily: "Medium",
  },
  reviewSection: {
    marginTop: "50px",
    fontFamily: "Medium",
  },
  reviewCard: {
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "12px",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  reviewRating: {
    color: "#fbbf24",
    display: "flex",
    gap: "2px",
  },
  reviewForm: {
    marginTop: "30px",
    borderTop: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    paddingTop: "20px",
  },
  input: {
    width: "95%",
    height: "50px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    resize: "vertical",
    fontFamily: "Regular",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    color: "inherit",
    padding: "5px",
  },
  starContainer: {
    marginBottom: "10px",
  },
  submitBtn: {
    backgroundColor: "#00b090",
    color: "#000",
    padding: "10px 16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontFamily: "Medium",
  },
};
