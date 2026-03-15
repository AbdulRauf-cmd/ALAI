import { useTheme } from "@/context/ThemeContext";
import { TEAM } from "@/utils/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

function TeamCard({ member, index }) {
  const { T } = useTheme();

  return (
    <Reveal delay={index * 100}>
      <div
        className={`relative ${T.surface} border ${T.border} rounded-2xl p-8 text-center overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 ${T.shadowCard}`}
      >
        {/* Bottom shimmer */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 transition-transform duration-300 origin-center scale-x-0 group-hover:scale-x-100"
          style={{ background: `linear-gradient(90deg, transparent, ${T.accentC}, transparent)` }}
        />

        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center font-display font-black text-2xl mx-auto mb-5 transition-all duration-300 group-hover:scale-105"
          style={{
            background: `linear-gradient(135deg, ${T.accent2C}, #001a33)`,
            border: `2.5px solid ${T.accentC}`,
            color: T.accentC,
            boxShadow: `0 0 0 0 ${T.glowC}`,
          }}
        >
          {member.initials}
        </div>

        {/* Focus badge */}
        <span
          className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-3`}
          style={{ background: T.glow2C, borderColor: T.accentC + "44", color: T.accentC }}
        >
          {member.focus}
        </span>

        <h3 className={`font-display font-black text-xl mb-1 ${T.text}`}>{member.name}</h3>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-4"
          style={{ color: T.accentC }}
        >
          {member.role}
        </p>

        <p className={`text-sm ${T.muted} font-light leading-relaxed mb-6`}>{member.bio}</p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 justify-center pt-5 border-t" style={{ borderColor: T.borderC }}>
          {member.skills.map((s) => (
            <span
              key={s}
              className={`text-xs px-2.5 py-1 rounded-md border ${T.tagBg} ${T.border} ${T.muted}`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Team() {
  const { T } = useTheme();

  return (
    <section id="team" className={`${T.bg} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionLabel>The People</SectionLabel>
          <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight mb-3 ${T.text}`}>
            Our Team
          </h2>
          <p className={`${T.muted} max-w-xl mb-14 font-light`}>
            Two developers. One unified vision. The people behind every system
            we build.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl">
          {TEAM.map((m, i) => (
            <TeamCard key={m.name} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
