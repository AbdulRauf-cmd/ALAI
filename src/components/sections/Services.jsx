import { useState, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";
import { SERVICES } from "@/utils/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { ChevronDown } from "lucide-react";

function ServiceCard({ service, index }) {
  const { T } = useTheme();
  const [open, setOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    setMousePos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <Reveal delay={index * 80}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`relative ${T.surface} border ${T.border} rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${T.shadowCard} group`}
      >
        {/* Glow spotlight */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, ${T.glowC}, transparent 65%)`,
          }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: `linear-gradient(90deg, ${T.accentC}, ${T.accent2C}, transparent)` }}
        />

        <div className="p-7">
          {/* Icon + title row */}
          <div className="flex items-start justify-between mb-4">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xl flex-shrink-0 transition-all duration-200 ${T.border} ${T.tagBg}`}
              style={{ boxShadow: open ? `0 0 18px ${T.glowC}` : "none" }}
            >
              {service.icon}
            </div>
            <span
              className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${T.border} ${T.muted}`}
            >
              {service.tech.slice(0, 2).join(" · ")}
            </span>
          </div>

          <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${T.accent}`}>
            {service.tagline}
          </p>
          <h3 className={`font-display font-black text-xl mb-3 ${T.text}`}>
            {service.title}
          </h3>
          <p className={`text-sm ${T.muted} font-light leading-relaxed`}>{service.desc}</p>

          {/* Expandable features */}
          <div
            className="overflow-hidden transition-all duration-400"
            style={{ maxHeight: open ? "400px" : "0", opacity: open ? 1 : 0 }}
          >
            <ul className="mt-5 space-y-2 border-t pt-5" style={{ borderColor: T.borderC }}>
              {service.features.map((f) => (
                <li key={f} className={`text-sm ${T.muted} flex items-start gap-2.5 font-light`}>
                  <span className={`${T.accent} mt-0.5 flex-shrink-0 text-base leading-none`}>→</span>
                  {f}
                </li>
              ))}
            </ul>
            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {service.tech.map((t) => (
                <span
                  key={t}
                  className={`text-xs px-2.5 py-1 rounded border ${T.tagBg} ${T.border} ${T.muted}`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`flex items-center gap-2 mt-5 text-xs font-semibold ${T.accent} hover:opacity-80 transition-opacity`}
          >
            <span
              className="h-px rounded-full transition-all duration-300 group-hover:w-10"
              style={{ width: "28px", background: T.accentC }}
            />
            {open ? "Show less" : "View details"}
            <ChevronDown
              size={14}
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  const { T } = useTheme();

  return (
    <section id="services" className={`${T.bg} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionLabel>What We Build</SectionLabel>
          <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight mb-3 ${T.text}`}>
            Our Services
          </h2>
          <p className={`${T.muted} max-w-xl mb-14 font-light`}>
            End-to-end software development across all major platforms — built
            to scale, built to last, built to fit your exact needs.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
