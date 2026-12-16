import { useId, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";
import DemoBox from "@/components/DemoBox";
import { requestContact } from "@/lib/contactPrefill";

const badge: Record<Project["status"], string> = {
  LIVE: "border-ok text-ok",
  DELIVERED: "border-accent text-accent",
  PROTOTYPE: "border-warn text-warn",
  "IN PROGRESS": "border-warn text-warn",
  PLANNED: "border-line-strong text-muted",
};

function Placeholder({ project }: { project: Project }) {
  return (
    <div
      className="flex aspect-[16/10] w-full flex-col overflow-hidden rounded-lg border border-line bg-elev"
      role="img"
      aria-label={`${project.title} screenshot placeholder`}
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="ml-2 truncate font-mono text-[0.7rem] text-muted">{project.id}.app</span>
      </div>
      <div className="flex flex-1 items-center justify-center font-mono text-xs uppercase tracking-widest text-muted">
        screenshot area
      </div>
    </div>
  );
}

function Shot({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const shots = project.screenshots ?? (project.screenshot ? [{ src: project.screenshot, alt: `${project.title} screenshot`, caption: "" }] : []);
  if (shots.length === 0) return <Placeholder project={project} />;
  const cur = shots[Math.min(i, shots.length - 1)];

  return (
    <figure>
      <div className="overflow-hidden rounded-lg border border-line bg-elev">
        <img
          key={cur.src}
          src={cur.src}
          alt={cur.alt}
          loading="lazy"
          decoding="async"
          width={1400}
          height={875}
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
      {cur.caption && <figcaption className="mt-2 text-sm text-muted">{cur.caption}</figcaption>}
      {shots.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2" aria-label="Screenshots">
          {shots.map((s, n) => (
            <li key={s.src}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show screenshot ${n + 1} of ${shots.length}: ${s.caption || s.alt}`}
                aria-current={n === i}
                className={`block w-full overflow-hidden rounded-md border-2 ${n === i ? "border-accent" : "border-line hover:border-line-strong"}`}
              >
                <img src={s.src} alt="" loading="lazy" decoding="async" width={1400} height={875} className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

function LinkChip({ href, children, cursor }: { href?: string; children: string; cursor?: string }) {
  if (!href) return null; // no link yet: show nothing rather than a dead button
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-cursor={cursor} className="btn">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function ProjectCard({ project, defaultOpen = false }: { project: Project; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const panelId = useId();
  const inProgress = project.status === "IN PROGRESS" || project.status === "PLANNED"; // not finished yet

  return (
    <article className="panel hud">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="block w-full rounded-[14px] p-5 text-left sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-widest text-muted">CASE FILE {project.code}</span>
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider ${badge[project.status]} ${project.status === "LIVE" ? "live-badge" : ""}`}
          >
            {project.status === "LIVE" ? <span className="status-dot" aria-hidden="true" /> : <span aria-hidden="true">●</span>}
            <span className={project.status === "LIVE" ? "live-text" : undefined}>{project.status}</span>
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{project.title}</h3>
        <p className="mt-2 max-w-3xl text-muted">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="rounded-md border border-line bg-elev px-2 py-1 font-mono text-xs">
              {t}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-sm font-bold text-accent">
          {open ? "Close case file" : "Open case file"}
          <span aria-hidden="true" className={`transition-transform ${open ? "rotate-90" : ""}`}>
            →
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            key="body"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 border-t border-line p-5 sm:p-6 lg:grid-cols-2">
              <div className="space-y-6">
                <Shot project={project} />
                <dl className="space-y-5">
                  <div>
                    <dt className="label">The problem</dt>
                    <dd className="mt-2">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="label">{inProgress ? "What it will do" : "What I built"}</dt>
                    <dd className="mt-2">
                      <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
                        {project.built.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="label">{inProgress ? "Status" : "The result"}</dt>
                    <dd className="mt-2">{project.result}</dd>
                  </div>
                  <div>
                    <dt className="label">My role</dt>
                    <dd className="mt-2">{project.role}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-3">
                  <LinkChip href={project.live} cursor="pin">Live site</LinkChip>
                  <LinkChip href={project.github}>GitHub</LinkChip>
                  {!project.github && project.sourceAccess === "request" && (
                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        requestContact({
                          subject: `Source access request: ${project.title}`,
                          message: `Hi Abubakar, I would like to request access to the ${project.title} source code.\n\nAbout me / my company:\n\nWhy I am interested:\n`,
                        })
                      }
                    >
                      Request source access <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </div>
              {(project.demo || project.versions || project.roles || project.security || project.highlights) && (
                <div className="space-y-6">
                  {project.demo && <DemoBox demo={project.demo} />}
                  {project.versions && (
                    <div className="panel p-5 sm:p-6">
                      <p className="label">Available versions</p>
                      <ul className="mt-3 divide-y divide-line">
                        {project.versions.map((v) => (
                          <li key={v.name} className="py-3 first:pt-0 last:pb-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-display font-bold">{v.name}</span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${v.available ? badge.LIVE : "border-line-strong text-muted"}`}
                              >
                                {v.available ? "Available" : "Not yet"}
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-muted">{v.note}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.roles && (
                    <div className="panel p-5 sm:p-6">
                      <p className="label">{project.rolesTitle ?? "Who uses it"}</p>
                      <dl className="mt-4 space-y-4">
                        {project.roles.map((r) => (
                          <div key={r.name} className="border-l-2 border-accent pl-3">
                            <dt className="font-display font-bold">{r.name}</dt>
                            <dd className="text-muted">{r.can}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                  {project.highlights && (
                    <div className="panel p-5 sm:p-6">
                      <p className="label">{project.highlights.title}</p>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                        {project.highlights.items.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.security && (
                    <div className="panel p-5 sm:p-6">
                      <p className="label">Security</p>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                        {project.security.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </article>
  );
}
