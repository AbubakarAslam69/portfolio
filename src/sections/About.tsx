import { about } from "@/data/content";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="about-title">
      <SectionHead id="about-title" label="01 / About" title="Who's behind the keyboard" />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="panel hud h-full space-y-4 p-6 sm:p-8">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="panel h-full p-6 sm:p-8">
            <p className="label">Service record</p>
            <ol className="mt-5 space-y-5 border-l border-line pl-5">
              {about.timeline.map((t) => (
                <li key={t.when} className="relative">
                  <span className="absolute -left-[26px] top-2 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_var(--glow)]" />
                  <p className="font-mono text-xs text-muted">{t.when}</p>
                  <p className="font-semibold">{t.what}</p>
                  <p className="text-muted">{t.where}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
