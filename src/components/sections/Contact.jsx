import { useTheme } from "@/context/ThemeContext";
import { COMPANY } from "@/utils/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { MapPin, Clock, Mail, ArrowRight } from "lucide-react";

const INFO_ITEMS = [
  { icon: MapPin,  label: "Location", value: "Kanyakumari, Tamil Nadu, India" },
  { icon: Clock,   label: "Availability", value: "Open for new projects" },
  { icon: Mail,    label: "Email", value: "Coming soon" },
];

export default function Contact() {
  const { T } = useTheme();

  return (
    <section id="contact" className={`${T.bg2} relative z-10 py-24 px-5 sm:px-8`}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 className={`font-display font-black text-4xl sm:text-5xl tracking-tight mb-4 ${T.text}`}>
            Let's Build Together
          </h2>
          <p className={`${T.muted} max-w-xl mb-14 font-light`}>
            Have a project in mind? Whether it's a full ERP system, a web
            platform, or a custom desktop tool — we'd love to hear about it.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left — CTA card */}
          <Reveal>
            <div
              className={`relative ${T.surface} border ${T.border} rounded-2xl p-8 overflow-hidden h-full`}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, transparent, ${T.accentC}, transparent)` }}
              />
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-5 pointer-events-none"
                style={{ background: T.accentC, transform: "translate(30%, -30%)" }}
              />

              <span className="text-3xl block mb-5">📬</span>
              <h3 className={`font-display font-black text-2xl mb-3 ${T.text}`}>
                Contact details coming soon
              </h3>
              <p className={`text-sm ${T.muted} font-light leading-relaxed mb-6`}>
                We're setting up our official contact channels. In the
                meantime, you can connect with us through our professional
                network. Our full contact page will be live shortly.
              </p>

              <div className="space-y-3">
                {INFO_ITEMS.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${T.tagBg} ${T.border}`}
                  >
                    <Icon size={15} style={{ color: T.accentC }} className="flex-shrink-0" />
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${T.accent}`}>{label}</p>
                      <p className={`text-sm ${T.muted} font-light`}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right — What to expect */}
          <Reveal delay={100}>
            <div className={`relative ${T.surface} border ${T.border} rounded-2xl p-8 h-full`}>
              <h3 className={`font-display font-bold text-lg mb-5 ${T.text}`}>
                What to expect when you reach out
              </h3>
              <div className="space-y-4">
                {[
                  { n: "01", t: "Quick Response", d: "We respond to all project inquiries within 24 hours." },
                  { n: "02", t: "Discovery Call", d: "A focused call to understand your business and requirements." },
                  { n: "03", t: "Proposal", d: "A detailed scope, timeline, and cost breakdown — no surprises." },
                  { n: "04", t: "Kickoff", d: "We move fast. Development begins within days of agreement." },
                ].map(({ n, t, d }) => (
                  <div key={n} className="flex items-start gap-4">
                    <span
                      className="font-display font-black text-sm flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border"
                      style={{ borderColor: T.accentC + "44", color: T.accentC, background: T.glow2C }}
                    >
                      {n}
                    </span>
                    <div>
                      <p className={`text-sm font-semibold mb-0.5 ${T.text}`}>{t}</p>
                      <p className={`text-sm ${T.muted} font-light`}>{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
