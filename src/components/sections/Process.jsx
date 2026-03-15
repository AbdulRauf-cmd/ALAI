import { useTheme } from "@/context/ThemeContext";
import { PROCESS } from "@/utils/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Process() {
  const { T } = useTheme();

  return (
    <section id="process" className={`${T.bg} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionLabel>How We Work</SectionLabel>
          <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight mb-3 ${T.text}`}>
            Our Process
          </h2>
          <p className={`${T.muted} max-w-xl mb-16 font-light`}>
            A proven, transparent approach to delivering software that actually works for your business.
          </p>
        </Reveal>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${T.accentC}55, ${T.accentC}55, transparent)` }}
          />

          {PROCESS.map((step, i) => (
            <Reveal key={step.step} delay={i * 100}>
              <div className="relative flex flex-col items-center text-center px-6 py-8">
                {/* Step number bubble */}
                <div
                  className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center font-display font-black text-lg mb-5 border-2 transition-all duration-300 hover:scale-110"
                  style={{
                    borderColor: T.accentC,
                    background: `radial-gradient(circle, ${T.accent2C}55, ${T.isDark ? "#0e1825" : "#ffffff"})`,
                    color: T.accentC,
                    boxShadow: `0 0 24px ${T.glow2C}`,
                  }}
                >
                  {step.step}
                </div>

                <h3 className={`font-display font-bold text-lg mb-2 ${T.text}`}>{step.title}</h3>
                <p className={`text-sm ${T.muted} font-light leading-relaxed`}>{step.desc}</p>

                {/* Arrow between steps (mobile / tablet) */}
                {i < PROCESS.length - 1 && (
                  <div className={`lg:hidden mt-6 text-lg ${T.accent}`}>↓</div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
