import { useTheme } from "@/context/ThemeContext";

export default function SectionLabel({ children }) {
  const { T } = useTheme();
  return (
    <p className={`text-xs font-bold tracking-[3px] uppercase mb-2 ${T.accent}`}>
      {children}
    </p>
  );
}
