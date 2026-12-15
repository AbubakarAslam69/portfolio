import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";

export default function Missions() {
  return (
    <section id="missions" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="missions-title">
      <Reveal>
        <p className="label">03 / Missions</p>
        <h2 id="missions-title" className="mt-3 font-display text-3xl font-bold sm:text-5xl">
          Case files from the field
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Real systems, built end to end. Open a case file for the problem, what I built, and the result.
        </p>
      </Reveal>
      <div className="mt-10 space-y-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05}>
            <ProjectCard project={p} defaultOpen={i === 0} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
