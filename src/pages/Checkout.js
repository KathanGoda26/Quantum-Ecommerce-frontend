import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../utils/authContext";
import axios from "axios";
import { toast } from "react-toastify";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const cartKey = user?.email ? `cart_${user.email}` : "cart_guest";
  const totalKey = user?.email ? `total_${user.email}` : "guest_total";

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    billing: {
      address: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
      gstin: "",
    },
    shipping: {
      address: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
      deliveryNote: "",
    },
    items: [],
    promoCode: "",
    total: 0,
    discount: 0,
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const savedTotal = Number(localStorage.getItem(totalKey)) || 0;
    setForm((prev) => ({ ...prev, items: savedCart, total: savedTotal }));
  }, [cartKey, totalKey]);

  const handleInputChange = (e, section, field) => {
    const value = e.target.value;
    if (section) {
      setForm((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      }));
    } else {
      setForm((prev) => ({ ...prev, [field]: value }));
    }
  };

  const validateForm = () => {
    const { name, email, phone, billing, shipping } = form;
    if (!name || !email || !phone) {
      toast.error("Name, email and phone are required.");
      return false;
    }
    if (
      !billing.address ||
      !billing.city ||
      !billing.state ||
      !billing.pincode
    ) {
      toast.error("Please fill all billing address fields.");
      return false;
    }
    if (
      !shipping.address ||
      !shipping.city ||
      !shipping.state ||
      !shipping.pincode
    ) {
      toast.error("Please fill all shipping address fields.");
      return false;
    }
    return true;
  };

  const handlePayment = async (items) => {
    if (!validateForm()) return;

    if (!user) {
      toast.error("Please login to proceed with checkout.");
      navigate("/login", { state: { from: "/checkout" } });
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/orders/create",
        {
          amount: form.total,
          customerId: user._id, 
        }
      );
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: "INR",
        name: "Quantum Store",
        description: "Order Payment",
        order_id: data.orderId,
        handler: async function (response) {
          const payment = {
            status: "Paid",
            method: "Razorpay",
            orderId: response.razorpay_order_id,
            paymentId: response.razorpay_payment_id,
          };

          const orderData = {
            customerId: user?._id || null,
            customer: {
              name: form.name,
              email: form.email,
              phone: form.phone,
            },
            billingAddress: form.billing,
            shippingAddress: form.shipping,
            orderItems: form.items.map((item) => ({
              productId: item._id || item.id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
            })),
            payment,
            totalAmount: form.total,
            discount: form.discount,
            tax: 0,
            finalAmount: form.total - form.discount,
          };

          await axios.post("http://localhost:5000/api/orders/save", orderData);
          toast.success("Order placed successfully!");
          localStorage.removeItem(cartKey);
          localStorage.removeItem(totalKey);
          navigate("/thankyou");
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: "#1A202C",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error("Payment initialization failed.");
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
      <h2 style={styles.heading}>Checkout</h2>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: 2 }}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Customer Information</h3>
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => handleInputChange(e, null, "name")}
              style={styles.input}
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => handleInputChange(e, null, "email")}
              style={styles.input}
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => handleInputChange(e, null, "phone")}
              style={styles.input}
            />
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Billing Address</h3>
            {Object.keys(form.billing).map((key) => (
              <input
                key={key}
                placeholder={key}
                value={form.billing[key]}
                onChange={(e) => handleInputChange(e, "billing", key)}
                style={styles.input}
              />
            ))}
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Shipping Address</h3>
            {Object.keys(form.shipping).map((key) => (
              <input
                key={key}
                placeholder={key}
                value={form.shipping[key]}
                onChange={(e) => handleInputChange(e, "shipping", key)}
                style={styles.input}
              />
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Order Summary</h3>
            {form.items.map((item) => (
              <div key={item._id || item.id} style={styles.itemRow}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <hr />
            <div style={styles.totalRow}>
              <strong>Total:</strong> ₹{form.total}
            </div>
            <button onClick={handlePayment} style={styles.button}>
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

const styles = {
  card: {
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    padding: "1.5rem",
    marginBottom: "2rem",
    borderRadius: "12px",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    fontFamily: "Medium",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  heading: {
    textAlign: "center",
    fontSize: "2rem",
    marginBottom: "1.5rem",
    fontFamily: "Bold",
  },
  sectionTitle: {
    fontSize: "1.25rem",
    marginBottom: "1rem",
    color: "inherit",
  },
  input: {
    display: "block",
    width: "90%",
    padding: "0.75rem 1rem",
    marginBottom: "1rem",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
    borderRadius: "8px",
    fontSize: "15px",
    fontFamily: "Regular",
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    color: "inherit",
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.75rem",
    fontSize: "1rem",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "1.1rem",
    fontWeight: "bold",
    marginTop: "1rem",
  },
  button: {
    backgroundColor: "#00b090",
    color: "#000",
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "1.5rem",
    width: "100%",
    fontFamily: "Medium",
  },
};
