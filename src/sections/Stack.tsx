import { stack } from "@/data/content";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";

/** Skills as a node graph: each group is a hub with its skills wired off a rail. */
export default function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="stack-title">
      <SectionHead
        id="stack-title"
        label="02 / Stack"
        title="The toolkit, wired together"
        intro="What I reach for, grouped by the job it does."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {stack.map((g, i) => (
          <Reveal key={g.id} delay={i * 0.06}>
            <div className="panel hud h-full p-6">
              <div className="flex items-center gap-3">
                <span
                  className="grid h-9 w-9 place-items-center rounded-lg border border-accent font-mono text-sm font-bold text-accent shadow-[0_0_16px_var(--glow)]"
                  aria-hidden="true"
                >
                  {g.title[0]}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight">{g.title}</h3>
                  <p className="text-sm text-muted">{g.blurb}</p>
                </div>
              </div>
              <ul className="relative mt-5 ml-4 space-y-2 border-l border-line-strong pl-6">
                {g.nodes.map((n) => (
                  <li key={n} className="group relative">
                    <span
                      className="absolute -left-6 top-1/2 h-px w-6 bg-line-strong transition-colors group-hover:bg-accent"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute -left-[29px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-accent bg-bg transition-colors group-hover:bg-accent"
                      aria-hidden="true"
                    />
                    <span className="inline-block rounded-md border border-line bg-elev px-2.5 py-1 font-mono text-sm transition-colors group-hover:border-accent">
                      {n}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
