import React from "react";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";
import Routers from "../Routers";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider, useTheme } from "../utils/themeContext";

const AppContainer = ({ children }) => {
  const { theme } = useTheme();

  const themeStyles =
  
    theme === "dark"
      ? {
          backgroundColor: "transparent",
          color: "#f5f5f5",
          minHeight: "100vh",
          transition: "background 0.3s, color 0.3s",
        }
      : {
          backgroundColor: "transparent",
          color: "#000000",
          minHeight: "100vh",
          transition: "background 0.3s, color 0.3s",
        };
  return <div style={themeStyles}>{children}</div>;
};

const Layout = () => {
  return (
    <ThemeProvider>
      <AppContainer>
        <Header />
        <Routers />
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </AppContainer>
    </ThemeProvider>
  );
};

export default Layout;
