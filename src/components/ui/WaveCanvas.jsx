import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function WaveCanvas() {
  const { T } = useTheme();
  const ref = useRef(null);
  const rafRef = useRef(null);
  const tRef = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { amp: 55, freq: 0.0075, speed: 0.010, yF: 0.38, ci: 0, lw: 1.4 },
      { amp: 35, freq: 0.0110, speed: 0.016, yF: 0.52, ci: 1, lw: 1.0 },
      { amp: 70, freq: 0.0055, speed: 0.007, yF: 0.67, ci: 2, lw: 1.6 },
      { amp: 28, freq: 0.0150, speed: 0.020, yF: 0.80, ci: 3, lw: 0.8 },
      { amp: 45, freq: 0.0090, speed: 0.013, yF: 0.92, ci: 4, lw: 1.1 },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const colors = T.waveColors;
      waves.forEach((w) => {
        ctx.beginPath();
        ctx.lineWidth = w.lw;
        ctx.strokeStyle = colors[Math.min(w.ci, colors.length - 1)];
        for (let x = 0; x <= W; x += 3) {
          const y =
            H * w.yF +
            Math.sin(x * w.freq + tRef.current * w.speed * 60) * w.amp +
            Math.sin(x * w.freq * 1.8 + tRef.current * w.speed * 35) * (w.amp * 0.35);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      tRef.current += 0.016;
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [T.waveColors]);

  return (
    <canvas
      ref={ref}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: T.isDark ? 0.18 : 0.14 }}
    />
  );
}
