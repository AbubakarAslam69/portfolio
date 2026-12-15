import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import Terminal, { type TermLine } from "@/components/Terminal";
import TacticalStrip from "@/components/TacticalStrip";

const lines: TermLine[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: `${site.name}, ${site.role.toLowerCase()} from ${site.location}` },
  { kind: "cmd", text: "cat stack.txt" },
  { kind: "out", text: "Laravel · PHP · React · Django · MySQL · Postgres" },
  { kind: "cmd", text: "echo $PITCH" },
  { kind: "out", text: "I turn messy business processes into fast, reliable web apps." },
  { kind: "cmd", text: "status --freelance" },
  { kind: "out", text: "● accepting new projects" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(!!reduce);

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:pt-32" aria-labelledby="hero-title">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="label">00 / Command center</p>
          <h1 id="hero-title" className="mt-4 font-display text-4xl font-bold leading-[1.05] sm:text-6xl">
            Hi, I'm {site.name.split(" ")[0]}.
            <span className="gradient-text mt-2 block">I build software that runs your business.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{site.pitch}</p>

          <m.div
            className="mt-8 flex flex-wrap gap-3"
            initial={false}
            animate={{ opacity: ready ? 1 : 0.0, y: ready ? 0 : 12 }}
            transition={{ duration: 0.5 }}
            aria-hidden={!ready}
          >
            <a href="#missions" className="btn btn-primary" tabIndex={ready ? 0 : -1}>
              View work <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn" tabIndex={ready ? 0 : -1}>
              Hire me
            </a>
          </m.div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 font-mono text-sm">
            {[
              ["Laravel", "production"],
              ["REST + Sanctum", "APIs"],
              ["RBAC", "role-based"],
            ].map(([k, v]) => (
              <div key={k} className="border-l-2 border-accent pl-3">
                <dt className="font-bold text-ink">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Terminal lines={lines} onDone={() => setReady(true)} />
      </div>
      <TacticalStrip />
    </section>
  );
}
