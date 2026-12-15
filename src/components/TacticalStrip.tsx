import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { useClock } from "@/hooks/useClock";

const blips = [
  { x: 104, y: 46, d: "0s" },
  { x: 52, y: 70, d: "0.9s" },
  { x: 96, y: 112, d: "1.7s" },
  { x: 58, y: 118, d: "2.4s" },
];

function Radar() {
  return (
    <svg data-cursor="precision" viewBox="0 0 160 160" className="h-36 w-36 shrink-0 sm:h-40 sm:w-40" role="img" aria-label="Decorative radar display">
      <circle cx="80" cy="80" r="76" fill="var(--bg-elev)" stroke="var(--border-strong)" />
      {[56, 36, 16].map((r) => (
        <circle key={r} cx="80" cy="80" r={r} fill="none" stroke="var(--border)" />
      ))}
      <line x1="80" y1="4" x2="80" y2="156" stroke="var(--border)" />
      <line x1="4" y1="80" x2="156" y2="80" stroke="var(--border)" />
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i * 10 * Math.PI) / 180;
        const len = i % 9 === 0 ? 7 : 3;
        return (
          <line
            key={i}
            x1={80 + Math.sin(a) * 76}
            y1={80 - Math.cos(a) * 76}
            x2={80 + Math.sin(a) * (76 - len)}
            y2={80 - Math.cos(a) * (76 - len)}
            stroke="var(--border-strong)"
          />
        );
      })}
      <g className="radar-sweep">
        <path d="M80 80 L80 4 A76 76 0 0 1 133.7 26.3 Z" fill="var(--accent)" opacity="0.18" />
        <line x1="80" y1="80" x2="80" y2="4" stroke="var(--accent)" strokeWidth="1.5" />
      </g>
      {blips.map((b) => (
        <circle key={b.d} className="radar-blip" cx={b.x} cy={b.y} r="2.6" fill="var(--accent)" style={{ animationDelay: b.d }} />
      ))}
      <circle cx="80" cy="80" r="2.5" fill="var(--text)" />
    </svg>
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
