/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        // Dark palette
        dark: {
          bg:      "rgba(5,9,15,0.92)",
          bg2:     "rgba(9,15,26,0.90)",
          surface: "#0e1825",
          border:  "#162233",
        },
        // Light palette (ice blue)
        ice: {
          bg:      "rgba(232,246,251,0.88)",
          bg2:     "rgba(218,238,248,0.88)",
          surface: "#ffffff",
          border:  "#b0ddf0",
        },
        accent: {
          DEFAULT: "#00c8f0",
          dark:    "#006ea8",
          light:   "#0077aa",
        },
      },
      animation: {
        "spin-slow":     "spin 18s linear infinite",
        "spin-slow-rev": "spin 28s linear infinite reverse",
        "float":         "float 5s ease-in-out infinite",
        "pulse-slow":    "pulse 3s ease-in-out infinite",
        "fade-up":       "fadeUp 0.7s ease both",
        "wave-in":       "waveIn 0.6s ease both",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-12px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        waveIn: {
          from: { opacity: "0", transform: "scaleX(0)" },
          to:   { opacity: "1", transform: "scaleX(1)" },
        },
      },
      backdropBlur: { xs: "2px" },
      boxShadow: {
        "glow-cyan":  "0 0 32px rgba(0,200,240,0.25)",
        "glow-blue":  "0 0 32px rgba(0,110,168,0.25)",
        "card-dark":  "0 8px 40px rgba(0,0,0,0.4)",
        "card-light": "0 8px 40px rgba(0,120,180,0.08)",
      },
    },
  },
  plugins: [],
};
