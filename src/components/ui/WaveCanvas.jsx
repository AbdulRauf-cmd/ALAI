import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function WaveCanvas() {
  const { T } = useTheme();

  // Mutable ref so the draw loop always reads the latest colors without restarting
  const colorsRef = useRef(T.waveColors);
  const ref     = useRef(null);
  const rafRef  = useRef(null);
  const tRef    = useRef(0);

  // Keep colors in sync when theme switches
  useEffect(() => {
    colorsRef.current = T.waveColors;
  }, [T.waveColors]);

  // Draw loop — mount once only
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { amp: 55, freq: 0.0075, speed: 0.010, yF: 0.28, ci: 0, lw: 1.8 },
      { amp: 38, freq: 0.0110, speed: 0.016, yF: 0.42, ci: 1, lw: 1.4 },
      { amp: 65, freq: 0.0055, speed: 0.007, yF: 0.56, ci: 2, lw: 2.0 },
      { amp: 30, freq: 0.0150, speed: 0.020, yF: 0.70, ci: 3, lw: 1.2 },
      { amp: 48, freq: 0.0090, speed: 0.013, yF: 0.84, ci: 0, lw: 1.6 },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const colors = colorsRef.current;
      waves.forEach((w) => {
        ctx.beginPath();
        ctx.lineWidth  = w.lw;
        ctx.strokeStyle = colors[Math.min(w.ci, colors.length - 1)];
        for (let x = 0; x <= W; x += 2) {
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
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position:      "fixed",
        top:           0,
        left:          0,
        width:         "100%",
        height:        "100%",
        pointerEvents: "none",
        zIndex:        1,          // sits above the page bg, below all content
        opacity:       T.isDark ? 0.55 : 0.45,
      }}
    />
  );
}
