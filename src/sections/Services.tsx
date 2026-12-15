import { services } from "@/data/content";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="services-title">
      <SectionHead
        id="services-title"
        label="04 / Services"
        title="What I can build for you"
        intro="Small team or solo founder, one clear point of contact from first call to launch."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.code} delay={i * 0.06}>
            <div className="panel hud h-full p-6">
              <p className="font-mono text-xs tracking-widest text-accent">{s.code}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
