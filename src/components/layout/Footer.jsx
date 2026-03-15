import { useTheme } from "@/context/ThemeContext";
import { NAV_LINKS, COMPANY } from "@/utils/data";
import WaveLogo from "@/components/ui/WaveLogo";
import { MapPin, Mail, Phone, Globe } from "lucide-react";

export default function Footer() {
  const { T } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className={`${T.bg2} border-t ${T.border} relative z-10`}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <WaveLogo size="text-xl" className="mb-3" />
          <p className={`text-sm ${T.muted} italic mb-4`}>"{COMPANY.tagline}"</p>
          <p className={`text-sm ${T.muted} font-light leading-relaxed max-w-xs`}>
            Enterprise software company based in Kanyakumari, Tamil Nadu. We build ERP systems, web, mobile, and desktop applications — engineered for real business needs.
          </p>
          <div className={`flex items-center gap-2 mt-4 text-sm ${T.muted}`}>
            <MapPin size={14} className={T.accent} />
            <span>{COMPANY.location}</span>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className={`text-xs font-bold tracking-[2px] uppercase mb-4 ${T.accent}`}>Services</h4>
          <ul className="space-y-2">
            {["Web Applications","Mobile Apps","Desktop Software","ERP Systems"].map(s => (
              <li key={s}>
                <a href="#services" className={`text-sm ${T.muted} hover:${T.accent} transition-colors`}>{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className={`text-xs font-bold tracking-[2px] uppercase mb-4 ${T.accent}`}>Company</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={`text-sm ${T.muted} hover:${T.accent} transition-colors`}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={`border-t ${T.border} px-5 sm:px-8 py-4 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3`}>
        <p className={`text-xs ${T.muted}`}>
          © {year} ALAI Solutions. All rights reserved.
        </p>
        <p className={`text-xs ${T.muted}`}>
          Built with precision · Kanyakumari, Tamil Nadu
        </p>
        <p className={`text-xs ${T.muted} flex items-center gap-1`}>
          Contact info coming soon
          <span className={`w-1.5 h-1.5 rounded-full ${T.accentBg} animate-pulse ml-1`}/>
        </p>
      </div>
    </footer>
  );
}
