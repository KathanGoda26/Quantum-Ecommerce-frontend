import { createContext, useEffect, useState, useContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const localTheme = localStorage.getItem("theme");
    if (localTheme) {
      setTheme(localTheme);
      document.documentElement.classList.add(localTheme);
      applyThemeVars(localTheme);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light");
      const initial = prefersDark ? "dark" : "light";
      document.documentElement.classList.add(initial);
      applyThemeVars(initial);
    }
  }, []); 

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.remove(theme);
    document.documentElement.classList.add(newTheme);
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    applyThemeVars(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

function applyThemeVars(nextTheme) {
  const root = document.documentElement;
  if (nextTheme === "dark") {
    root.style.setProperty("--content-bg", "transparent");
    root.style.setProperty("--text-color", "#f5f5f5");
    root.style.setProperty("--particles-bg", "#000000");
    root.style.setProperty("--header-bg", "rgba(14, 16, 15, 0.95)");
    root.style.setProperty("--footer-bg", "rgba(14, 16, 15, 0.95)");
    root.style.setProperty("--sidebar-bg", "rgba(14, 16, 15, 0.95)");
    root.style.setProperty("--border-color", "rgba(255, 255, 255, 0.1)");
  } else {
    root.style.setProperty("--content-bg", "transparent");
    root.style.setProperty("--text-color", "#333");
    root.style.setProperty("--particles-bg", "transparent");
    root.style.setProperty("--header-bg", "rgba(240, 240, 240, 0.95)");
    root.style.setProperty("--footer-bg", "rgba(240, 240, 240, 0.95)");
    root.style.setProperty("--sidebar-bg", "rgba(255, 255, 255, 0.95)");
    root.style.setProperty("--border-color", "rgba(0, 0, 0, 0.1)");
  }
}
