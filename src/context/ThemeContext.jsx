import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("alai-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.classList.toggle("light", !dark);
    localStorage.setItem("alai-theme", dark ? "dark" : "light");
  }, [dark]);

  const T = dark
    ? {
        isDark: true,
        bg:         "bg-dark-bg",
        bg2:        "bg-dark-bg2",
        surface:    "bg-dark-surface",
        border:     "border-dark-border",
        borderC:    "#162233",
        text:       "text-[#d8eeff]",
        textC:      "#d8eeff",
        muted:      "text-[#4d6e8a]",
        mutedC:     "#4d6e8a",
        accent:     "text-accent",
        accentC:    "#00c8f0",
        accent2C:   "#006ea8",
        accentBg:   "bg-accent",
        glowC:      "rgba(0,200,240,0.18)",
        glow2C:     "rgba(0,200,240,0.08)",
        navBg:      "bg-dark-bg/80",
        tagBg:      "bg-dark-surface",
        cardHover:  "hover:bg-dark-surface",
        shadowCard: "shadow-card-dark",
        heroClass:  "hero-gradient-dark",
        waveColors: [
          "rgba(0,200,240,0.55)",
          "rgba(0,130,200,0.42)",
          "rgba(0,180,230,0.48)",
          "rgba(0,100,180,0.36)",
          "rgba(0,220,255,0.32)",
        ],
        particleC: "rgba(0,200,240,",
      }
    : {
        isDark: false,
        bg:         "bg-ice-bg",
        bg2:        "bg-ice-bg2",
        surface:    "bg-ice-surface",
        border:     "border-ice-border",
        borderC:    "#b0ddf0",
        text:       "text-[#0a1f2e]",
        textC:      "#0a1f2e",
        muted:      "text-[#4a7a9b]",
        mutedC:     "#4a7a9b",
        accent:     "text-accent-light",
        accentC:    "#0077aa",
        accent2C:   "#005588",
        accentBg:   "bg-accent-light",
        glowC:      "rgba(0,119,170,0.15)",
        glow2C:     "rgba(0,119,170,0.07)",
        navBg:      "bg-ice-bg/85",
        tagBg:      "bg-ice-bg2",
        cardHover:  "hover:bg-ice-bg",
        shadowCard: "shadow-card-light",
        heroClass:  "hero-gradient-light",
        waveColors: [
          "rgba(0,100,160,0.45)",
          "rgba(0,80,140,0.38)",
          "rgba(0,120,180,0.42)",
          "rgba(0,60,120,0.30)",
          "rgba(0,140,200,0.35)",
        ],
        particleC: "rgba(0,140,200,",
      };

  return (
    <ThemeContext.Provider value={{ dark, setDark, T }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
