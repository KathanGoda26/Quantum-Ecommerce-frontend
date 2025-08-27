import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../utils/authContext";
import { toast } from "react-toastify";
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
} from "framer-motion";

const styles = {
  wrapper: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "2rem",
    minHeight: "100vh",
  },
  title: {
    fontSize: "1.75rem",
    fontFamily: "Medium",
    marginBottom: "1.5rem",
    textAlign: "center",
    color: "inherit",
  },
  emptyText: {
    color: "inherit",
    fontSize: "1rem",
    textAlign: "center",
    fontFamily: "Regular",
  },
  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    listStyle: "none",
    padding: 0,
    fontFamily: "Regular",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    borderRadius: "0.75rem",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  itemName: {
    fontSize: "1rem",
    fontWeight: "500",
    marginBottom: "0.25rem",
  },
  itemPrice: {
    fontSize: "0.9rem",
    color: "inherit",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  actionButton: {
    padding: "0.25rem 0.6rem",
    fontSize: "1rem",
    borderRadius: "0.375rem",
    backgroundColor: "#00b090",
    color: "#000",
    cursor: "pointer",
    border: "none",
  },
  removeButton: {
    marginLeft: "0.5rem",
    fontSize: "0.875rem",
    color: "#e63946",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "Regular",
  },
  cartFooter: {
    textAlign: "right",
  },
  total: {
    fontSize: "1.25rem",
    fontFamily: "Medium",
    marginBottom: "1rem",
  },
  checkoutButton: {
    fontSize: "1rem",
    backgroundColor: "#00b090",
    color: "#000",
    borderRadius: "0.5rem",
    border: "none",
    cursor: "pointer",
    fontFamily: "Regular",
    padding: "0.6rem 1rem",
  },
  counterContainer: {
    position: "relative",
    display: "inline-block",
    minWidth: "40px",
    textAlign: "center",
    overflow: "hidden",
    height: "30px",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    borderRadius: "0.375rem",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
  },
  counterDigit: {
    position: "relative",
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  counterNumber: {
    position: "absolute",
    width: "100%",
    textAlign: "center",
    top: 0,
  },
};

const RollingCounter = ({ value }) => {
  const animatedValue = useSpring(value, { stiffness: 300, damping: 30 });

  useEffect(() => {
    animatedValue.set(value);
  }, [value, animatedValue]);

  const y = useTransform(animatedValue, (latest) => {
    const height = 30;
    return -latest * height;
  });

  return (
    <div style={styles.counterContainer}>
      <div style={styles.counterDigit}>
        <motion.div style={{ ...styles.counterNumber, y }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              style={{
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.1rem",
                fontWeight: "bold",
                lineHeight: "30px",
              }}
            >
              {i}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const CartPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const cartKey = user?.email ? `cart_${user.email}` : "cart_guest";
  const totalKey = user?.email ? `total_${user.email}` : "guest_total";

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const mergedCart = savedCart.reduce((acc, item) => {
      const normalizedId = item._id || item.id || item.productId || "unknown";
      const existingIndex = acc.findIndex(
        (i) =>
          i._id === normalizedId ||
          i.id === normalizedId ||
          i.productId === normalizedId
      );
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 1;
      const newItem = {
        ...item,
        _id: normalizedId,
        price,
        quantity,
      };
      if (existingIndex !== -1) {
        acc[existingIndex].quantity += quantity;
      } else {
        acc.push(newItem);
      }
      return acc;
    }, []);
    const totalAmount = mergedCart.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
      0
    );
    setItems(mergedCart);
    setTotal(totalAmount);
    localStorage.setItem(cartKey, JSON.stringify(mergedCart));
    localStorage.setItem(totalKey, totalAmount.toString());
  }, [cartKey, totalKey]);

  const updateCart = (updatedItems) => {
    setItems(updatedItems);
    localStorage.setItem(cartKey, JSON.stringify(updatedItems));
    const updatedTotal = updatedItems.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
      0
    );
    setTotal(updatedTotal);
    localStorage.setItem(totalKey, updatedTotal.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleQuantityChange = (index, action) => {
    const updated = [...items];
    if (action === "increment") updated[index].quantity += 1;
    else if (action === "decrement") {
      updated[index].quantity -= 1;
      if (updated[index].quantity === 0) {
        toast.info("Item removed from cart");
        updated.splice(index, 1);
      }
    }
    updateCart(updated);
  };

  const handleRemoveItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    toast.success("Item removed from cart");
    updateCart(updated);
  };

  const handleCheckout = () => {
    if (items.length > 0) navigate("/checkout");
    else toast.warn("Cart is empty!");
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>My Cart</h2>

      {items.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={styles.emptyText}
        >
          Your cart is empty.
        </motion.p>
      ) : (
        <>
          <ul style={styles.cartList}>
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.li
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={styles.cartItem}
                >
                  <div>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemPrice}>₹{item.price}</p>
                  </div>
                  <div style={styles.actions}>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleQuantityChange(index, "decrement")}
                      style={styles.actionButton}
                    >
                      −
                    </motion.button>

                    <RollingCounter value={item.quantity} />

                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleQuantityChange(index, "increment")}
                      style={styles.actionButton}
                    >
                      +
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRemoveItem(index)}
                      style={styles.removeButton}
                    >
                      Remove
                    </motion.button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={styles.cartFooter}
          >
            <motion.p
              key={total}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              style={styles.total}
            >
              Total: ₹{total}
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={styles.checkoutButton}
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </motion.button>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default CartPage;
