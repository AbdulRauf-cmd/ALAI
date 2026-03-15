import { useTheme } from "@/context/ThemeContext";
import { PROJECTS } from "@/utils/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { CheckCircle, Clock } from "lucide-react";

function ProjectCard({ project, index }) {
  const { T } = useTheme();
  const isCompleted = project.status === "completed";

  return (
    <Reveal delay={index * 100}>
      <div
        className={`relative ${T.surface} border ${T.border} rounded-2xl overflow-hidden h-full flex flex-col group transition-all duration-300 hover:-translate-y-1.5 ${T.shadowCard}`}
      >
        {/* Top gradient line */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: isCompleted
              ? `linear-gradient(90deg, ${T.accentC}, ${T.accent2C}, transparent)`
              : "linear-gradient(90deg, #f59e0b, #d97706, transparent)",
          }}
        />

        <div className="p-8 flex flex-col flex-1">
          {/* Header row */}
          <div className="flex items-start justify-between mb-5 gap-3">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border"
              style={
                isCompleted
                  ? { background: T.glow2C, borderColor: T.accentC + "44", color: T.accentC }
                  : { background: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.35)", color: "#f59e0b" }
              }
            >
              {isCompleted
                ? <CheckCircle size={11} />
                : <Clock size={11} />}
              {project.label}
            </span>
            <span className={`text-xs ${T.muted} font-medium`}>{project.year}</span>
          </div>

          {/* Title */}
          <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${T.muted}`}>
            {project.subtitle}
          </p>
          <h3 className={`font-display font-black text-2xl mb-3 ${T.text}`}>
            {project.title}
          </h3>
          <p className={`text-sm ${T.muted} font-light leading-relaxed mb-6`}>{project.desc}</p>

          {/* Highlights */}
          <div className="flex-1 mb-6">
            <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${T.accent}`}>
              Key Features
            </p>
            <ul className="grid grid-cols-1 gap-1.5">
              {project.highlights.map((h) => (
                <li key={h} className={`flex items-start gap-2 text-sm ${T.muted} font-light`}>
                  <span className={`${T.accent} flex-shrink-0 mt-0.5`}>→</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech chips */}
          <div className="flex flex-wrap gap-1.5 pt-5 border-t" style={{ borderColor: T.borderC }}>
            {project.tech.map((t) => (
              <span
                key={t}
                className={`text-xs px-2.5 py-1 rounded-md border ${T.tagBg} ${T.border} ${T.muted} transition-colors group-hover:border-opacity-60`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const { T } = useTheme();

  return (
    <section id="projects" className={`${T.bg2} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionLabel>Our Work</SectionLabel>
          <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight mb-3 ${T.text}`}>
            Projects
          </h2>
          <p className={`${T.muted} max-w-xl mb-14 font-light`}>
            Real systems built from scratch. Every project is a direct
            reflection of our commitment to quality and business impact.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
