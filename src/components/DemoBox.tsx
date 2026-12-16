import { useState } from "react";
import type { Project } from "@/data/projects";

type Demo = NonNullable<Project["demo"]>;

/** "Try it live" box: demo logins with copy buttons + a guided checklist. */
export default function DemoBox({ demo }: { demo: Demo }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard blocked; user can select manually */
    }
  };

  return (
    <aside className="panel hud p-5 sm:p-6" aria-label="Try the live demo">
      <p className="label flex items-center gap-2">
        <span className="status-dot" aria-hidden="true" /> <span className="live-text">Try it live</span>
      </p>
      <p className="mt-3 text-muted">{demo.intro}</p>

      <a href={demo.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">
        Open live demo <span aria-hidden="true">↗</span>
      </a>

      {demo.logins.length > 0 && (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="font-mono text-xs uppercase tracking-wider text-muted">
                <th className="py-2 pr-4 font-medium">Try it as</th>
                <th className="py-2 pr-4 font-medium">Email</th>
              </tr>
            </thead>
            <tbody>
              {demo.logins.map((l) => (
                <tr key={l.email} className="border-t border-line">
                  <td className="py-3 pr-4 font-semibold">{l.as}</td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() => copy(l.email)}
                      className="rounded-md border border-line bg-elev px-2 py-1 font-mono text-[0.85rem] hover:border-accent"
                      aria-label={`Copy ${l.email}`}
                    >
                      {copied === l.email ? "copied ✓" : l.email}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {demo.password ? (
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
              {demo.logins.length > 1 ? "Password (both accounts):" : "Password:"}
              <button
                type="button"
                onClick={() => copy(demo.password!)}
                className="rounded-md border border-line bg-elev px-2 py-1 font-mono text-[0.85rem] text-ink hover:border-accent"
                aria-label="Copy demo password"
              >
                {copied === demo.password ? "copied ✓" : demo.password}
              </button>
            </p>
          ) : (
            demo.passwordNote && <p className="mt-2 text-sm italic text-muted">{demo.passwordNote}</p>
          )}
        </div>
      )}

      <h4 className="mt-5 font-display font-semibold">What to check</h4>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted marker:text-accent">
        {demo.steps.map((s) => (
          <li key={s.text}>
            {s.as && (
              <>
                As the <strong className="text-ink">{s.as.toLowerCase()}</strong>:{" "}
              </>
            )}
            {s.text}
          </li>
        ))}
      </ol>
    </aside>
  );
}
