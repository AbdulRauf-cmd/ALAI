import { useTheme } from "@/context/ThemeContext";
import clsx from "clsx";

export default function Button({ children, variant = "primary", href, onClick, className = "", ...props }) {
  const { T } = useTheme();

  const base = "inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 select-none";

  const variants = {
    primary: clsx(
      base,
      T.accentBg,
      "text-[#05090f] hover:-translate-y-0.5 active:translate-y-0",
      "shadow-glow-cyan hover:shadow-glow-cyan"
    ),
    ghost: clsx(
      base,
      `border ${T.border} ${T.muted}`,
      `hover:border-[${T.accentC}] hover:${T.accent}`,
      "backdrop-blur-sm bg-white/0 hover:bg-white/5"
    ),
    outline: clsx(
      base,
      `border-2`,
      "border-current",
      T.accent
    ),
  };

  const cls = clsx(variants[variant], className);

  if (href) return <a href={href} className={cls} {...props}>{children}</a>;
  return <button onClick={onClick} className={cls} {...props}>{children}</button>;
}
