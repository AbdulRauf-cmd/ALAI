import { useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { WHY_US } from "@/utils/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

function WhyCard({ item, index }) {
  const { T } = useTheme();
  const [hover, setHover] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 30, y: 30 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMousePos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <Reveal delay={index * 60}>
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className={`relative ${T.surface} border ${T.border} rounded-xl p-6 overflow-hidden group transition-all duration-250 hover:-translate-y-1 ${T.shadowCard}`}
      >
        {/* Spotlight glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, ${T.glowC}, transparent 60%)`,
            opacity: hover ? 1 : 0,
          }}
        />
        {/* Bottom shimmer on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px transition-transform duration-300 origin-center"
          style={{
            background: `linear-gradient(90deg, transparent, ${T.accentC}, transparent)`,
            transform: hover ? "scaleX(1)" : "scaleX(0)",
          }}
        />

        <span className="text-2xl block mb-4">{item.icon}</span>
        <h4 className={`font-display font-bold text-base mb-2 ${T.text}`}>{item.title}</h4>
        <p className={`text-sm ${T.muted} font-light leading-relaxed`}>{item.desc}</p>
      </div>
    </Reveal>
  );
}

export default function WhyUs() {
  const { T } = useTheme();

  return (
    <section id="why-us" className={`${T.bg2} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionLabel>Why ALAI</SectionLabel>
          <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight mb-3 ${T.text}`}>
            Why Choose Us
          </h2>
          <p className={`${T.muted} max-w-xl mb-14 font-light`}>
            We're not just developers — we're long-term partners invested in the success of every product we build.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_US.map((w, i) => (
            <WhyCard key={w.title} item={w} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
