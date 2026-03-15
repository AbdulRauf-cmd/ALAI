import { useTheme } from "@/context/ThemeContext";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const TAGS = [
  "Web Applications","Mobile Apps","Desktop Software",
  "ERP Systems","Invoice Systems","Custom Software","Kanyakumari, TN",
];

const ORBIT_ITEMS = [
  { icon: "🌐", label: "Web",     angle: 0   },
  { icon: "📱", label: "Mobile",  angle: 90  },
  { icon: "🖥️", label: "Desktop", angle: 180 },
  { icon: "⚙️", label: "ERP",     angle: 270 },
];

export default function About() {
  const { T } = useTheme();

  return (
    <section id="about" className={`${T.bg2} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* ── Visual ── */}
        <Reveal className="flex items-center justify-center order-2 md:order-1">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Rings */}
            <div
              className="absolute w-full h-full rounded-full border border-dashed animate-spin-slow"
              style={{ borderColor: T.accentC + "30" }}
            />
            <div
              className="absolute rounded-full border border-dashed animate-spin-slow-rev"
              style={{ width: "75%", height: "75%", borderColor: T.accentC + "20" }}
            />

            {/* Center orb */}
            <div
              className="relative z-10 w-32 h-32 rounded-full flex flex-col items-center justify-center text-center border-2 animate-float"
              style={{
                borderColor: T.accentC,
                background: `radial-gradient(circle at 40% 35%, ${T.accent2C}, #001a33)`,
                boxShadow: `0 0 48px ${T.glowC}, 0 0 80px ${T.glow2C}`,
              }}
            >
              <span className="font-display font-black text-lg text-white leading-tight">ALAI</span>
              <span className="text-xs text-white/60 mt-0.5 tracking-wider">SOLUTIONS</span>
            </div>

            {/* Orbit dots */}
            {ORBIT_ITEMS.map(({ icon, label, angle }) => {
              const rad = ((angle - 90) * Math.PI) / 180;
              const r = 118;
              const x = Math.cos(rad) * r;
              const y = Math.sin(rad) * r;
              return (
                <div
                  key={label}
                  className="absolute flex flex-col items-center gap-1 group transition-transform duration-200 hover:scale-125 cursor-default"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  <div
                    className={`w-11 h-11 rounded-full border flex items-center justify-center text-base ${T.surface} ${T.border} transition-all duration-200`}
                    style={{ boxShadow: `0 0 14px ${T.glow2C}` }}
                  >
                    {icon}
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${T.muted}`}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* ── Content ── */}
        <div className="order-1 md:order-2">
          <Reveal>
            <SectionLabel>About Us</SectionLabel>
            <h2
              className={`font-display font-black text-4xl sm:text-5xl tracking-tight leading-tight mb-6 ${T.text}`}
            >
              Built to flow.<br />Designed to last.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className={`${T.muted} mb-4 font-light leading-relaxed`}>
              <strong className={T.text}>ALAI Solutions</strong> is a software
              company rooted in Kanyakumari, Tamil Nadu — founded by a
              father-son duo united by one purpose: building technology that
              genuinely transforms businesses.
            </p>
            <p className={`${T.muted} mb-4 font-light leading-relaxed`}>
              We specialize in custom enterprise software — ERP systems, web
              platforms, mobile apps, and desktop tools — all engineered from
              the ground up to fit how your business actually works. No
              off-the-shelf compromises. No generic templates.
            </p>
            <p className={`${T.muted} mb-6 font-light leading-relaxed`}>
              <em className={T.text}>"Flowing Forward, Powering Progress"</em>{" "}
              isn't just our tagline — it's the principle behind every
              architecture decision and every line of code we write.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs px-3 py-1.5 rounded-md border ${T.tagBg} ${T.border} ${T.muted} hover:${T.accent} cursor-default transition-colors duration-200`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
