import React, { useContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../utils/authContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaUser,
  FaClipboardCheck,
  FaArrowRightFromBracket,
  FaGear,
  FaArrowRight,
  FaCartShopping,
} from "react-icons/fa6";
import io from "socket.io-client";

const orderSteps = [
  { label: "Order Placed", icon: <FaCartShopping /> },
  { label: "Processing", icon: <FaClipboardCheck /> },
  { label: "Shipped", icon: <FaArrowRight /> },
  { label: "Delivered", icon: <FaArrowRightFromBracket /> },
];

const socket = io("http://localhost:5000");

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTab, setSelectedTab] = useState("account");
  const [trackingOrderId, setTrackingOrderId] = useState(null);
  const [liveOrderStatus, setLiveOrderStatus] = useState(null);

  const fetchUserOrders = useCallback(async () => {
    const uid = user?._id || user?.id;
    if (!uid) return;
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `http://localhost:5000/api/orders/user/${uid}`
      );
      setOrders(response.data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Failed to fetch orders"
      );
      toast.error("Failed to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [user?._id, user?.id]);

  useEffect(() => {
    if (selectedTab === "orders" && user) {
      fetchUserOrders();
    }
  }, [fetchUserOrders, selectedTab, user]);

  useEffect(() => {
    if (selectedTab === "track" && trackingOrderId) {
      socket.emit("subscribeOrder", trackingOrderId);

      socket.on("orderStatusUpdate", (data) => {
        if (data.orderId === trackingOrderId) {
          setLiveOrderStatus(data.status);
        }
      });

      return () => {
        socket.off("orderStatusUpdate");
      };
    }
  }, [selectedTab, trackingOrderId]);

  const getStepIndex = (status) => {
    switch (status?.toLowerCase()) {
      case "order placed":
        return 0;
      case "processing":
        return 1;
      case "shipped":
        return 2;
      case "delivered":
        return 3;
      default:
        return 0;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleLogout = () => {
    logout();
    setSelectedTab("account");
    navigate("/");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const sidebarStyle = {
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    height: "100vh",
    width: "240px",
    position: "sticky",
    top: 0,
    padding: "1rem 0.5rem",
    display: "flex",
    flexDirection: "column",
    minWidth: "240px",
    borderRight: `1px solid var(--border-color, rgba(0, 0, 0, 0.1))`,
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
  };

  const sidebarMenuStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    marginBottom: "auto",
    marginTop: "2rem",
  };

  const sidebarBtnStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    color: "inherit",
    backgroundColor: "transparent",
    padding: "0.5rem",
    borderRadius: "0.5rem",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    width: "100%",
    textAlign: "left",
  };

  const sidebarActiveBtnStyle = {
    ...sidebarBtnStyle,
    color: "#fff",
    backgroundColor: "#00b090",
  };

  const mainContentStyle = {
    padding: "30px",
    backgroundColor: "inherit",
    minHeight: "100vh",
    flex: 1,
    color: "inherit",
    transition: "background 0.3s",
  };

  const profileCardStyle = {
    border: `1px solid var(--border-color, rgba(0, 0, 0, 0.1))`,
    borderRadius: "12px",
    padding: "1.5rem",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    width: "350px",
    marginBottom: "2rem",
  };

  const labelStyle = {
    fontFamily: "Medium",
    margin: "0.5rem 0 0.2rem",
    fontSize: "0.9rem",
    color: "#666",
  };

  const valueStyle = {
    marginBottom: "0.5rem",
    fontFamily: "Regular",
    width: "93%",
    padding: "8px 12px",
    border: `1px solid inherit`,
    borderRadius: "6px",
    backgroundColor: "inherit",
    color: "inherit",
  };

  const orderHeadingStyle = {
    fontSize: "1.5rem",
    fontFamily: "Bold",
    marginBottom: "1rem",
  };

  const orderListStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "800px",
  };

  const orderCardStyle = {
    padding: "1.5rem",
    border: `1px solid var(--border-color, rgba(0, 0, 0, 0.1))`,
    borderRadius: "8px",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
  };

  const orderHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
    paddingBottom: "0.5rem",
    borderBottom: `1px solid var(--border-color, rgba(0, 0, 0, 0.1))`,
  };

  const orderIdStyle = {
    fontFamily: "Medium",
    fontSize: "1.1rem",
  };

  const orderStatusStyle = (status) => ({
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "0.8rem",
    fontFamily: "Medium",
    backgroundColor:
      status === "PAID"
        ? "#00b090"
        : status === "PROCESSING"
        ? "#2196f3"
        : status === "CANCELLED"
        ? "#f44336"
        : "#ff9800",
    color: "#fff",
  });

  const orderDetailsStyle = {
    display: "flex",
    gap: "1.5rem",
    marginBottom: "1rem",
    fontSize: "0.9rem",
  };

  const orderItemsStyle = {
    margin: "1rem 0",
  };

  const orderItemStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "0.5rem 0",
    borderBottom: `1px solid inherit`,
    fontSize: "0.9rem",
  };

  const noOrdersTextStyle = {
    fontFamily: "Regular",
    color: "#666",
  };

  const errorTextStyle = {
    color: "#f44336",
    marginBottom: "1rem",
  };

  return (
    <div style={{ display: "flex" }}>
      <div style={sidebarStyle}>
        <nav style={sidebarMenuStyle}>
          <button
            style={
              selectedTab === "account"
                ? sidebarActiveBtnStyle
                : sidebarBtnStyle
            }
            onClick={() => setSelectedTab("account")}
            disabled={!user}
          >
            <FaUser style={{ marginRight: "8px" }} />
            Account
          </button>
          <button
            style={
              selectedTab === "orders" ? sidebarActiveBtnStyle : sidebarBtnStyle
            }
            onClick={() => setSelectedTab("orders")}
            disabled={!user}
          >
            <FaClipboardCheck style={{ marginRight: "8px" }} />
            My Orders
          </button>
          <button
            style={
              selectedTab === "track" ? sidebarActiveBtnStyle : sidebarBtnStyle
            }
            onClick={() => setSelectedTab("track")}
            disabled={!user || !trackingOrderId}
          >
            <FaClipboardCheck style={{ marginRight: "8px" }} />
            Track Order
          </button>
          <button
            style={
              selectedTab === "settings"
                ? sidebarActiveBtnStyle
                : sidebarBtnStyle
            }
            onClick={() => setSelectedTab("settings")}
            disabled={!user}
          >
            <FaGear style={{ marginRight: "8px" }} />
            Settings
          </button>
          {user ? (
            <button style={sidebarBtnStyle} onClick={handleLogout}>
              <FaArrowRightFromBracket style={{ paddingRight: "8px" }} />
              Logout
            </button>
          ) : (
            <button style={sidebarBtnStyle} onClick={handleLogin}>
              <FaArrowRight style={{ paddingRight: "8px" }} />
              Login
            </button>
          )}
        </nav>
      </div>

      <div style={mainContentStyle}>
        {user ? (
          <>
            {selectedTab === "account" && (
              <>
                <h2
                  style={{
                    fontSize: "2rem",
                    marginBottom: "1.5rem",
                    fontFamily: "Bold",
                  }}
                >
                  User Profile
                </h2>
                <div style={profileCardStyle}>
                  <h3 style={labelStyle}>Name:</h3>
                  <input
                    type="text"
                    style={valueStyle}
                    value={user?.name || "N/A"}
                    readOnly
                  />

                  <h3 style={labelStyle}>Email:</h3>
                  <input
                    type="text"
                    style={valueStyle}
                    value={user?.email || "N/A"}
                    readOnly
                  />
                </div>
              </>
            )}

            {selectedTab === "orders" && (
              <div style={orderListStyle}>
                <h3 style={orderHeadingStyle}>My Orders</h3>
                {error && <p style={errorTextStyle}>{error}</p>}
                {loading ? (
                  <p>Loading orders...</p>
                ) : orders.length > 0 ? (
                  <div style={orderListStyle}>
                    {orders.map((order) => (
                      <div key={order._id} style={orderCardStyle}>
                        <div style={orderHeaderStyle}>
                          <span style={orderIdStyle}>
                            Order #{order._id.slice(-6).toUpperCase()}
                          </span>
                          <span style={orderStatusStyle(order.status)}>
                            {order.status}
                          </span>
                        </div>
                        <div style={orderDetailsStyle}>
                          <p>
                            <strong>Date:</strong>
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                          <p>
                            <strong>Total:</strong>{" "}
                            {formatCurrency(order.finalAmount)}
                          </p>
                        </div>
                        <div style={orderItemsStyle}>
                          <h4>Items:</h4>
                          {order.orderItems.map((item) => (
                            <div key={item.productId} style={orderItemStyle}>
                              <span>
                                {item.quantity} × {item.name}
                              </span>
                              <span>
                                {formatCurrency(item.price * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <button
                          style={{
                            marginTop: "10px",
                            background: "#00b090",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            padding: "8px 16px",
                            cursor: "pointer",
                            fontFamily: "Medium",
                          }}
                          onClick={() => {
                            setTrackingOrderId(order._id);
                            setSelectedTab("track");
                            setLiveOrderStatus(order.status);
                          }}
                        >
                          Track This Order
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={noOrdersTextStyle}>
                    {user?._id || user?.id
                      ? "No orders found."
                      : "Log in to see your orders."}
                  </p>
                )}
              </div>
            )}

            {selectedTab === "track" && trackingOrderId && (
              <div
                style={{
                  margin: "32px 0 0 0",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    textAlign: "center",
                    marginTop: "18px",
                    marginBottom: "60px",
                    fontSize: "1rem",
                    color: "#7c3aed",
                  }}
                >
                  Current Status: <b>{liveOrderStatus || "Order Placed"}</b>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    position: "relative",
                    width: "100%",
                    maxWidth: "600px",
                    margin: "0 auto",
                    paddingLeft: "40px",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "18px",
                      top: "0",
                      bottom: "0",
                      width: "4px",
                      background: "#7c3aed",
                      borderRadius: "2px",
                      zIndex: 0,
                    }}
                  />
                  {orderSteps.map((step, idx) => {
                    const active = idx <= getStepIndex(liveOrderStatus);
                    return (
                      <div
                        key={step.label}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          marginBottom:
                            idx < orderSteps.length - 1 ? "48px" : "0",
                          position: "relative",
                          zIndex: 1,
                        }}
                      >
                        {/* Dot */}
                        <div
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            background: active ? "#7c3aed" : "#22223b",
                            border: active
                              ? "4px solid #a78bfa"
                              : "4px solid #22223b",
                            boxShadow: active ? "0 0 0 4px #a78bfa55" : "none",
                            marginRight: "24px",
                            marginLeft: "-10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.3s",
                          }}
                        >
                          {step.icon}
                        </div>
                        {/* Content */}
                        <div
                          style={{
                            background: "transparent",
                            padding: "0 0 0 0",
                            minHeight: "32px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "1.25rem",
                              fontWeight: "bold",
                              color: active ? "#fff" : "#a1a1aa",
                              marginBottom: "6px",
                            }}
                          >
                            {step.label}
                          </div>
                          {/* Optionally add description for each step here */}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <style>
                  {`
                    .pulse {
                      animation: pulse 1.2s infinite;
                    }
                    @keyframes pulse {
                      0% { box-shadow: 0 0 0 0 #00b09055; }
                      70% { box-shadow: 0 0 0 10px #00b09000; }
                      100% { box-shadow: 0 0 0 0 #00b09000; }
                    }
                  `}
                </style>
              </div>
            )}

            {selectedTab === "settings" && (
              <div style={{ fontSize: "1.2rem", color: "#374151" }}>
                Settings page is under development.
              </div>
            )}
          </>
        ) : (
          <div
            style={{ fontSize: "1.2rem", color: "#374151", marginTop: "2rem" }}
          >
            Please login to view your profile and orders.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
