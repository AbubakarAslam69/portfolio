// Animated tab icon: the radar from public/favicon.svg with a turning beam.
// Browsers don't animate SVG or GIF favicons reliably, so frames are drawn once and swapped.
const FRAMES = 36;
const FRAME_MS = 100;
const TAU = Math.PI * 2;
const CYAN = "#22d3ee";

function drawFrame(ctx: CanvasRenderingContext2D, turn: number) {
  const beam = turn * TAU - Math.PI / 2;
  const dot = (x: number, y: number, r: number, colour: string) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  };

  ctx.clearRect(0, 0, 64, 64);
  ctx.fillStyle = "#070b14";
  ctx.beginPath();
  ctx.roundRect(0, 0, 64, 64, 14);
  ctx.fill();

  // trail behind the beam
  ctx.fillStyle = "rgb(34 211 238 / 0.55)";
  ctx.beginPath();
  ctx.moveTo(32, 32);
  ctx.arc(32, 32, 25, beam - 1.15, beam);
  ctx.fill();

  ctx.strokeStyle = CYAN;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(32, 32, 25, 0, TAU);
  ctx.moveTo(32, 32);
  ctx.lineTo(32 + Math.cos(beam) * 25, 32 + Math.sin(beam) * 25);
  ctx.stroke();

  dot(32, 32, 4, "#ffffff");
  // the contact flares as the beam passes it, then fades
  const age = (((beam - Math.atan2(8, -11)) % TAU) + TAU) % TAU;
  dot(21, 40, 3.5 + 2.5 * (1 - age / TAU), CYAN);
}

export function startFaviconRadar() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx || !ctx.roundRect) return; // the static icon stays

  const frames = Array.from({ length: FRAMES }, (_, i) => {
    drawFrame(ctx, i / FRAMES);
    return canvas.toDataURL("image/png");
  });

  document.querySelectorAll('link[rel="icon"]').forEach((el) => el.remove());
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  document.head.appendChild(link);

  let i = 0;
  link.href = frames[0];
  setInterval(() => {
    if (document.hidden) return;
    i = (i + 1) % FRAMES;
    link.href = frames[i];
  }, FRAME_MS);
}
