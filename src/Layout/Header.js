import React, { useContext, useEffect, useState } from "react";
import {
  FaSistrix,
  FaBars,
  FaXmark,
  FaUser,
  FaMoon,
  FaSun,
  FaCartShopping,
} from "react-icons/fa6";
import { useTheme } from "../utils/themeContext";
import { AuthContext } from "../utils/authContext";

const Header = () => {
  const { user } = useContext(AuthContext);
  const [cartCount, setCartCount] = useState(0);
  const { theme, toggleTheme } = useTheme();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 650);
  const handleResize = () => setIsMobile(window.innerWidth <= 650);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearchClick = () => {
    setSidebarOpen(false);
  };

  const handleShowCart = () => {
    setSidebarOpen(false);
  };

  useEffect(() => {
    const cartKey = user?.email ? `cart_${user.email}` : "cart_guest";
    const cart = JSON.parse(localStorage.getItem(cartKey) || "[]");
    setCartCount(cart.length);
  }, [user]);

  useEffect(() => {
    const updateCart = () => {
      const cartKey = user?.email ? `cart_${user.email}` : "cart_guest";
      const cart = JSON.parse(localStorage.getItem(cartKey) || "[]");
      setCartCount(cart.length);
    };
    window.addEventListener("cartUpdated", updateCart);
    return () => window.removeEventListener("cartUpdated", updateCart);
  }, [user]);

  return (
    <>
      <header style={styles.header}>
        <div style={styles.leftSection}>
          {isMobile ? (
            <button onClick={() => setSidebarOpen(true)} style={styles.menuBtn}>
              <FaBars />
            </button>
          ) : (
            <nav style={styles.navLinks}>
              <a href="/" style={styles.link}>
                Home
              </a>
              <a href="/about" style={styles.link}>
                About
              </a>
              <a href="/products" style={styles.link}>
                Products
              </a>
              <a href="/blog" style={styles.link}>
                Blog
              </a>
            </nav>
          )}
        </div>

        <div style={styles.centerSection}>
          <h1 style={styles.logo}>Quantum Ecommerce</h1>
        </div>

        <div style={styles.rightSection}>
          {!isMobile && (
            <>
              <a href="/profile" style={styles.searchBtn}>
                <FaUser />
              </a>

              <a
                href="/search"
                onClick={handleSearchClick}
                style={styles.searchBtn}
              >
                <FaSistrix />
              </a>

              <div style={styles.cartWrapper}>
                <a href="/cart" onClick={handleShowCart} style={styles.cartBtn}>
                  <FaCartShopping />
                  {cartCount > 0 && (
                    <span style={styles.cartBadge}>{cartCount}</span>
                  )}
                </a>
              </div>
              
              <div style={styles.cartWrapper}>
                <button
                  type="button"
                  onClick={toggleTheme}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "inherit",
                    padding: 0,
                  }}
                  aria-label={
                    theme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                >
                  {theme === "dark" ? (
                    <FaSun style={{ marginRight: "8px", fontSize: "20px" }} />
                  ) : (
                    <FaMoon style={{ marginRight: "8px", fontSize: "20px" }} />
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {sidebarOpen && (
        <div style={styles.sidebarOverlay}>
          <div style={styles.sidebar}>
            <button
              onClick={() => setSidebarOpen(false)}
              style={styles.closeBtn}
            >
              <FaXmark />
            </button>

            <a href="/" style={styles.sidebarLink}>
              Home
            </a>
            <a href="/about" style={styles.sidebarLink}>
              About
            </a>
            <a href="/products" style={styles.sidebarLink}>
              Products
            </a>
            <a href="/blog" style={styles.sidebarLink}>
              Blog
            </a>

            <hr style={{ margin: "10px 0" }} />

            <a
              href="/profile"
              style={styles.sidebarLink}
              onClick={handleSearchClick}
            >
              Profile
            </a>

            <a
              href="/search"
              style={styles.sidebarLink}
              onClick={handleSearchClick}
            >
              Search
            </a>

            <a href="/cart" onClick={handleShowCart} style={styles.sidebarLink}>
              Show Cart ({cartCount})
            </a>

            <div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "inherit",
                    padding: 0,
                  }}
                  aria-label={
                    theme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                >
                  {theme === "dark" ? (
                    <p style={styles.sidebarLink}>Light Mode</p>
                  ) : (
                    <p style={styles.sidebarLink}>Dark Mode</p>
                  )}
                </button>
              </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    backgroundColor: "var(--header-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 30px",
    borderBottom: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  leftSection: { flex: 1, display: "flex", alignItems: "center" },
  centerSection: { flex: 1, display: "flex", justifyContent: "center" },
  rightSection: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "10px",
  },
  logo: { fontFamily: "Medium", fontSize: "1.8rem", color: "inherit" },
  navLinks: { display: "flex", gap: "20px" },
  link: { textDecoration: "none", fontFamily: "Regular", color: "inherit" },
  loginLink: {
    textDecoration: "none",
    fontFamily: "Regular",
    color: "#00b090",
  },
  logoutBtn: {
    backgroundColor: "#00b090",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#000",
    fontFamily: "Medium",
  },
  cartWrapper: {
    position: "relative",
    display: "inline-block",
  },
  cartBtn: {
    paddingRight: "6px",
    fontSize: "20px",
    color: "inherit",
    textDecoration: "none",
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: "-13px",
    right: "-4px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    fontWeight: "Bold",
  },
  searchBtn: {
    color: "inherit",
    paddingRight: "8px",
    paddingLeft: "5px",
    fontSize: "20px",
  },
  menuBtn: {
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "inherit ",
  },
  sidebarOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 2000,
  },
  sidebar: {
    width: "250px",
    height: "100%",
    backgroundColor: "var(--sidebar-bg, #fff)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "var(--text-color, #000)",
  },
  sidebarLink: {
    fontSize: "1.2rem",
    textDecoration: "none",
    color: "var(--text-color, #111)",
    fontFamily: "Regular",
  },
  sidebarBtn: { textDecoration: "none", fontFamily: "Regular", color: "#000" },
  sidebarLogoutBtn: {
    backgroundColor: "#ef4444",
    border: "none",
    padding: "10px 12px",
    color: "#fff",
    borderRadius: "5px",
    fontFamily: "Regular",
    cursor: "pointer",
  },
};
