import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { dark, setDark, T } = useTheme();

  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative w-14 h-7 rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${T.border} ${
        dark ? "bg-dark-surface" : "bg-ice-bg2"
      }`}
    >
      <span
        className={`absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-md transition-all duration-300 ${
          dark
            ? "translate-x-7 bg-accent"
            : "translate-x-0.5 bg-accent-light"
        }`}
      >
        {dark ? "🌙" : "☀️"}
      </span>
      <span className="sr-only">{dark ? "Dark mode" : "Light mode"}</span>
    </button>
  );
}
