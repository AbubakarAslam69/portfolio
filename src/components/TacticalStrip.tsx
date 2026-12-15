import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { useClock } from "@/hooks/useClock";

const PERIOD = 5; // seconds per sweep, matches --period in index.css
const R = 76;

// bearing in degrees clockwise from north, radius as a fraction of the dial
const contacts = [
  { bearing: 38, r: 0.62 },
  { bearing: 112, r: 0.34 },
  { bearing: 168, r: 0.78 },
  { bearing: 236, r: 0.5 },
  { bearing: 304, r: 0.7 },
];

const pt = (bearing: number, radius: number) => {
  const a = (bearing * Math.PI) / 180;
  return { x: 80 + Math.sin(a) * radius, y: 80 - Math.cos(a) * radius };
};

function Radar() {
  return (
    <div
      data-cursor="precision"
      className="radar relative h-36 w-36 shrink-0 sm:h-44 sm:w-44"
      role="img"
      aria-label="Decorative radar display"
    >
      {/* dial: face, range rings, crosshair */}
      <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="radar-face" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.07" />
            <stop offset="1" stopColor="var(--bg-elev)" stopOpacity="1" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="80" r={R} fill="url(#radar-face)" stroke="var(--border-strong)" />
        {[0.75, 0.5, 0.25].map((f) => (
          <circle key={f} cx="80" cy="80" r={R * f} fill="none" stroke="var(--border-strong)" strokeOpacity="0.7" strokeDasharray={f === 0.5 ? "2 3" : undefined} />
        ))}
        <line x1="80" y1={80 - R} x2="80" y2={80 + R} stroke="var(--border-strong)" strokeOpacity="0.7" />
        <line x1={80 - R} y1="80" x2={80 + R} y2="80" stroke="var(--border-strong)" strokeOpacity="0.7" />
        {[45, 135].map((d) => {
          const p = pt(d, R), q = pt(d + 180, R);
          return <line key={d} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="var(--border)" strokeDasharray="2 4" />;
        })}
      </svg>

      <div className="radar-sweep" aria-hidden="true" />

      {/* bezel, bearing labels, contacts */}
      <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {Array.from({ length: 72 }).map((_, i) => {
          const d = i * 5;
          const len = d % 30 === 0 ? 7 : d % 10 === 0 ? 4 : 2;
          const p = pt(d, R), q = pt(d, R - len);
          return <line key={d} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={d % 90 === 0 ? "var(--accent)" : "var(--border-strong)"} strokeWidth={d % 90 === 0 ? 1.4 : 1} />;
        })}
        {[
          ["N", 0],
          ["E", 90],
          ["S", 180],
          ["W", 270],
        ].map(([l, d]) => {
          const p = pt(d as number, R - 15);
          return (
            <text key={l} x={p.x} y={p.y + 2.6} textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill={l === "N" ? "var(--accent)" : "var(--text-muted)"}>
              {l}
            </text>
          );
        })}
        {contacts.map((c) => {
          const p = pt(c.bearing, R * c.r);
          const delay = `${(c.bearing / 360) * PERIOD - PERIOD}s`;
          return (
            <g key={c.bearing}>
              <circle className="radar-ring" cx={p.x} cy={p.y} r="3" fill="none" stroke="var(--accent)" style={{ animationDelay: delay }} />
              <circle className="radar-blip" cx={p.x} cy={p.y} r="2.4" fill="var(--accent)" style={{ animationDelay: delay, filter: "drop-shadow(0 0 3px var(--accent))" }} />
            </g>
          );
        })}
        <circle cx="80" cy="80" r="2.6" fill="var(--text)" />
        <circle cx="80" cy="80" r="5.5" fill="none" stroke="var(--accent)" strokeOpacity="0.6" />
      </svg>
    </div>
  );
}

function Readout({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="border-l-2 border-accent pl-3">
      <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{k}</dt>
      <dd className={`font-mono text-sm font-bold sm:text-base ${accent ? "text-ok" : "text-ink"}`}>{v}</dd>
    </div>
  );
}

/** Mission-control readout strip: radar plus facts a client cares about. */
export default function TacticalStrip() {
  const time = useClock(site.timezone);

  return (
    <div className="panel hud mt-12 overflow-hidden">
      <div className="hazard" aria-hidden="true" />
      <div className="flex flex-col items-center gap-6 p-5 sm:flex-row sm:p-6">
        <Radar />
        <div className="w-full">
          <p className="label">Operations readout</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-3">
            <Readout k="Status" v={site.available ? "Taking projects" : "Booked"} accent={site.available} />
            <Readout k="Local time" v={time} />
            <Readout k="Response" v="Within 24 h" />
            <Readout k="Core stack" v="Laravel · React" />
            <Readout k="Delivery" v="End to end" />
            <Readout k="Case files" v={String(projects.length).padStart(2, "0")} />
          </dl>
        </div>
      </div>
    </div>
  );
}
