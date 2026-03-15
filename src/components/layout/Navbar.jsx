import { useState, useRef } from "react";
import { NAV_LINKS } from "@/utils/data";
import { useNavScroll, useClickOutside } from "@/hooks";
import { useTheme } from "@/context/ThemeContext";
import WaveLogo from "@/components/ui/WaveLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { T } = useTheme();
  const { scrolled, activeSection } = useNavScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useClickOutside(menuRef, () => setMenuOpen(false));

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${T.navBg} backdrop-blur-xl border-b ${T.border} ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="relative" style={{ minWidth: 200 }}>
            <WaveLogo size="text-lg" />
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`nav-link px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive ? T.accent : T.muted
                  } hover:${T.accent}`}
                >
                  {label}
                  {isActive && (
                    <span
                      className="absolute -bottom-0.5 left-0 right-0 h-px rounded-full"
                      style={{ background: T.accentC }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {/* Mobile menu btn */}
            <button
              ref={menuRef}
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 rounded-lg border transition-colors ${T.border} ${T.muted} hover:${T.accent}`}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden border-t ${T.border} ${T.navBg} backdrop-blur-xl overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 py-3 flex flex-col gap-0.5">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleNavClick(e, href)}
              className={`py-2.5 px-2 text-sm font-medium border-b last:border-0 ${T.border} ${T.muted} hover:${T.accent} transition-colors`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
