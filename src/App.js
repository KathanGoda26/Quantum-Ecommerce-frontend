import React from "react";
import "./App.css";
import Layout from "./Layout/Layout";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./utils/authContext";
import { ThemeProvider } from "./utils/themeContext";
import ScrollToTop from "./utils/scrollToTop";
import Particles from './animations/Particles';

function App() {
  return (
    <Particles
    particleColors={['#673ee6', '#673ee6']}
    particleCount={250}
    particleSpread={10}
    speed={0.2}
    particleBaseSize={100}
    moveParticlesOnHover={true}
    alphaParticles={false}
    disableRotation={false}
  >
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  </Particles>
  );
}

export default App;


