import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const PERIOD = 4500; // ms per revolution
const TAU = Math.PI * 2;

type Dot = { a: number; r: number; size: number; power: number };

// Fixed seed: the same "weather" on every visit.
function makeDots(): Dot[] {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // clusters as [bearing in degrees, distance 0..1, spread, number of dots]
  const clusters = [
    [305, 0.56, 0.23, 320],
    [338, 0.72, 0.17, 200],
    [272, 0.42, 0.16, 160],
    [52, 0.6, 0.14, 140],
    [128, 0.4, 0.11, 80],
    [214, 0.7, 0.13, 110],
  ];

  const dots: Dot[] = [];
  for (const [bearing, dist, spread, count] of clusters) {
    const b = (bearing * Math.PI) / 180;
    for (let i = 0; i < count; i++) {
      // denser and brighter towards the middle of a cluster
      const off = spread * Math.pow(rand(), 0.8) * (0.6 + rand());
      const dir = rand() * TAU;
      const x = Math.sin(b) * dist + Math.cos(dir) * off;
      const y = -Math.cos(b) * dist + Math.sin(dir) * off;
      const r = Math.hypot(x, y);
      if (r > 0.93) continue;
      dots.push({
        a: (Math.atan2(y, x) + TAU) % TAU,
        r,
        size: 0.9 + rand() * 1.4,
        power: Math.max(0.3, 1 - off / (spread * 1.6)),
      });
    }
  }
  return dots;
}

const DOTS = makeDots();

/** Sweeping beam that lights up clusters of dots, which then fade until the next pass. */
export default function RadarEchoes() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let rgb = "34 211 238";
    const readColour = () => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().slice(1);
      const n = parseInt(hex, 16);
      if (hex.length === 6 && !Number.isNaN(n)) rgb = `${n >> 16} ${(n >> 8) & 255} ${n & 255}`;
    };
    const colour = (alpha: number) => `rgb(${rgb} / ${alpha})`;

    const draw = (time: number) => {
      const size = canvas.clientWidth;
      const px = Math.round(size * (window.devicePixelRatio || 1));
      if (canvas.width !== px) canvas.width = canvas.height = px;
      ctx.setTransform(px / size, 0, 0, px / size, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const c = size / 2;
      const R = c * 0.95;
      // canvas angles: 0 = east, clockwise. A still frame is used for reduced motion.
      const beam = reduce ? TAU * 0.8 : ((time % PERIOD) / PERIOD) * TAU;

      if (!reduce) {
        const trail = ctx.createConicGradient(beam, c, c);
        trail.addColorStop(0, colour(0));
        trail.addColorStop(0.7, colour(0));
        trail.addColorStop(0.94, colour(0.1));
        trail.addColorStop(1, colour(0.4));
        ctx.fillStyle = trail;
        ctx.beginPath();
        ctx.arc(c, c, R, 0, TAU);
        ctx.fill();
      }

      for (const d of DOTS) {
        const age = reduce ? 0.35 : ((beam - d.a + TAU) % TAU) / TAU; // 0 = just swept
        const glow = Math.pow(1 - age, 1.4);
        const x = c + Math.cos(d.a) * d.r * R;
        const y = c + Math.sin(d.a) * d.r * R;
        ctx.fillStyle = colour(Math.min(1, (0.08 + 1.1 * glow) * d.power));
        ctx.beginPath();
        ctx.arc(x, y, d.size * (size / 200) * (1 + glow * 0.5), 0, TAU);
        ctx.fill();
      }

      if (!reduce) {
        ctx.strokeStyle = colour(1);
        ctx.lineWidth = 1.6;
        ctx.shadowColor = colour(1);
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(c, c);
        ctx.lineTo(c + Math.cos(beam) * R, c + Math.sin(beam) * R);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    };

    let frame = 0;
    let visible = true;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (reduce) draw(0);
      else if (visible) frame = requestAnimationFrame(loop);
    };

    readColour();
    start();

    // stop drawing while scrolled out of view
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    seen.observe(canvas);

    const theme = new MutationObserver(() => {
      readColour();
      start();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      theme.disconnect();
    };
  }, [reduce]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
