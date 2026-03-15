import { useRef, useEffect, useState, useCallback } from "react";
import { useTheme } from "@/context/ThemeContext";

// Each character in "ALAI SOLUTIONS" gets its own wave ripple
export default function WaveLogo({ className = "", size = "text-xl" }) {
  const { T } = useTheme();
  const containerRef = useRef(null);
  const [ripples, setRipples] = useState([]); // array of { id, charIdx, t }
  const rafRef = useRef(null);

  const text1 = "ALAI";
  const text2 = "SOLUTIONS";

  // Wave displacement for a character at index `charIdx` given active ripples
  const getDisplacement = useCallback((charIdx, totalChars, rips) => {
    let dy = 0, colorMix = 0;
    rips.forEach(({ charIdx: src, t }) => {
      const dist = Math.abs(charIdx - src);
      const waveFront = t * 12; // wave travels 12 chars/second equiv
      const waveWidth = 3.5;
      // Wave is a travelling sine pulse
      const phase = (waveFront - dist) * 1.2;
      const envelope = Math.exp(-Math.pow(dist - waveFront * 0.85, 2) / (2 * waveWidth * waveWidth));
      const decay = Math.exp(-t * 1.8);
      dy += Math.sin(phase) * 14 * envelope * decay;
      colorMix = Math.max(colorMix, envelope * decay);
    });
    return { dy, colorMix };
  }, []);

  // Animate ripples
  useEffect(() => {
    let last = performance.now();
    const animate = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setRipples((prev) => {
        const next = prev
          .map((r) => ({ ...r, t: r.t + dt }))
          .filter((r) => r.t < 1.8);
        return next;
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const triggerRipple = useCallback((charIdx) => {
    setRipples((prev) => [
      ...prev.filter((r) => r.t < 1.5),
      { id: Date.now() + Math.random(), charIdx, t: 0 },
    ]);
  }, []);

  const handleMouseEnter = useCallback(() => {
    // Trigger a wave from the start
    triggerRipple(0);
    setTimeout(() => triggerRipple(5), 80);
  }, [triggerRipple]);

  const handleTouchStart = useCallback((e) => {
    e.preventDefault();
    triggerRipple(0);
    setTimeout(() => triggerRipple(5), 80);
  }, [triggerRipple]);

  const handleCharEnter = useCallback((idx) => {
    triggerRipple(idx);
  }, [triggerRipple]);

  const allChars = [...text1.split(""), " ", ...text2.split("")];
  const totalChars = allChars.length;

  return (
    <a
      href="#hero"
      ref={containerRef}
      className={`flex items-center select-none no-underline ${className}`}
      style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.5px", textDecoration: "none" }}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleTouchStart}
      aria-label="ALAI Solutions — home"
    >
      <WaveRippleCanvas accentC={T.accentC} ripples={ripples} totalChars={totalChars} />
      <span className="flex items-end" style={{ lineHeight: 1, position: "relative" }}>
        {allChars.map((char, i) => {
          const { dy, colorMix } = getDisplacement(i, totalChars, ripples);
          const isSpace = char === " ";
          const isAlai = i < 4;
          const baseColor = isAlai ? T.accentC : T.textC;
          // Interpolate toward white/bright during wave
          const r1 = parseInt(T.accentC.slice(1, 3), 16);
          const g1 = parseInt(T.accentC.slice(3, 5), 16);
          const b1 = parseInt(T.accentC.slice(5, 7), 16);
          const waveColor = `rgba(${r1 + (255 - r1) * colorMix * 0.6},${
            g1 + (255 - g1) * colorMix * 0.4
          },${b1 + (255 - b1) * colorMix * 0.4},1)`;

          return (
            <span
              key={i}
              onMouseEnter={() => !isSpace && handleCharEnter(i)}
              style={{
                display: "inline-block",
                transform: `translateY(${-dy}px)`,
                color: colorMix > 0.05 ? waveColor : baseColor,
                width: isSpace ? "0.35em" : undefined,
                transition: "color 0.05s",
                willChange: "transform",
              }}
              className={`${size} wave-logo-char`}
            >
              {isSpace ? "\u00A0" : char}
            </span>
          );
        })}
      </span>
    </a>
  );
}

// Subtle shimmer line under the logo during wave
function WaveRippleCanvas({ accentC, ripples, totalChars }) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      if (ripples.length === 0) { rafRef.current = requestAnimationFrame(draw); return; }
      ripples.forEach(({ charIdx, t }) => {
        const x = (charIdx / totalChars) * W;
        const spread = t * W * 0.9;
        const alpha = Math.max(0, (1 - t / 1.5) * 0.5);
        const grad = ctx.createRadialGradient(x, H / 2, 0, x, H / 2, spread);
        grad.addColorStop(0, accentC + "88");
        grad.addColorStop(0.4, accentC + "33");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.globalAlpha = alpha;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [ripples, accentC, totalChars]);

  return (
    <canvas
      ref={ref}
      width={200}
      height={40}
      style={{
        position: "absolute",
        left: 0,
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        opacity: 0.6,
        borderRadius: 4,
        width: "200px",
        height: "40px",
      }}
    />
  );
}
