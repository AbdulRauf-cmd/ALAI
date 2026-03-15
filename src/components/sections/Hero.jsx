import { useTheme } from "@/context/ThemeContext";
import { HERO_STATS } from "@/utils/data";
import Button from "@/components/ui/Button";
import { ArrowDown, Zap } from "lucide-react";

export default function Hero() {
  const { T } = useTheme();

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex flex-col justify-center pt-28 pb-20 px-5 sm:px-8 ${T.heroClass}`}
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Badge */}
        <div
          className="animate-fade-up opacity-0"
          style={{ animationFillMode: "forwards", animationDelay: "0ms" }}
        >
          <span
            className={`inline-flex items-center gap-2 text-xs font-bold tracking-[2px] uppercase px-4 py-1.5 rounded-full border ${T.border} ${T.tagBg} ${T.accent} mb-7`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${T.accentBg} animate-pulse`} />
            Kanyakumari, Tamil Nadu &nbsp;·&nbsp; Est. 2024
          </span>
        </div>

        {/* Headline */}
        <div
          className="animate-fade-up opacity-0"
          style={{ animationFillMode: "forwards", animationDelay: "80ms" }}
        >
          <h1
            className={`font-display font-black text-5xl sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] leading-[1.02] tracking-tight mb-5 ${T.text}`}
          >
            Software That
            <br />
            <span className={`${T.accent} relative inline-block`}>
              Moves
              <span
                className="absolute bottom-1 left-0 right-0 h-[3px] rounded-full animate-wave-in"
                style={{
                  background: `linear-gradient(90deg, ${T.accentC}, transparent)`,
                  animationFillMode: "forwards",
                  animationDelay: "600ms",
                  transformOrigin: "left",
                  opacity: 0,
                  animation: "waveIn 0.8s 0.6s ease forwards",
                }}
              />
            </span>{" "}
            Business
          </h1>
        </div>

        {/* Slogan */}
        <div
          className="animate-fade-up opacity-0"
          style={{ animationFillMode: "forwards", animationDelay: "160ms" }}
        >
          <p
            className={`font-display font-semibold text-base sm:text-lg lg:text-xl mb-4 tracking-wide`}
            style={{ color: T.accentC }}
          >
            "Flowing Forward, Powering Progress"
            <span className={`${T.muted} font-normal text-sm ml-2`}>
              — ALAI Solutions
            </span>
          </p>
        </div>

        {/* Description */}
        <div
          className="animate-fade-up opacity-0"
          style={{ animationFillMode: "forwards", animationDelay: "240ms" }}
        >
          <p className={`text-base sm:text-lg ${T.muted} max-w-xl mb-10 font-light leading-relaxed`}>
            We build enterprise-grade ERP systems, web, mobile, and desktop
            applications — engineered for performance, designed for real
            businesses in the real world.
          </p>
        </div>

        {/* CTA */}
        <div
          className="animate-fade-up opacity-0 flex flex-wrap gap-3 mb-16"
          style={{ animationFillMode: "forwards", animationDelay: "320ms" }}
        >
          <Button href="#projects" variant="primary">
            <Zap size={15} />
            See Our Work
          </Button>
          <Button href="#services" variant="ghost">
            Explore Services →
          </Button>
        </div>

        {/* Stats */}
        <div
          className={`animate-fade-up opacity-0 flex flex-wrap gap-8 sm:gap-12 pt-8 border-t ${T.border}`}
          style={{ animationFillMode: "forwards", animationDelay: "400ms" }}
        >
          {HERO_STATS.map(({ value, label }) => (
            <div key={label}>
              <p
                className={`font-display font-black text-3xl sm:text-4xl leading-none mb-1 ${T.accent}`}
              >
                {value}
              </p>
              <p className={`text-xs uppercase tracking-widest ${T.muted}`}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${T.muted} hover:${T.accent} transition-colors text-xs tracking-widest uppercase animate-bounce`}
        aria-label="Scroll to about"
      >
        <span
          className="w-px h-8 block"
          style={{ background: `linear-gradient(to bottom, transparent, ${T.mutedC})` }}
        />
        <ArrowDown size={12} />
      </a>
    </section>
  );
}
