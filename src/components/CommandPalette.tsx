import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { scrollToId, scrollToTop } from "@/lib/smoothScroll";

type Cmd = { id: string; label: string; hint: string; run: () => void };

type Props = {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
};

const jump = (id: string) => () => (id === "top" ? scrollToTop() : scrollToId(id));

export default function CommandPalette({ open, onClose, onToggleTheme }: Props) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const commands: Cmd[] = useMemo(
    () => [
      { id: "top", label: "Go to Command center", hint: "00", run: jump("top") },
      { id: "about", label: "Go to About", hint: "01", run: jump("about") },
      { id: "stack", label: "Go to Stack", hint: "02", run: jump("stack") },
      { id: "missions", label: "Go to Missions", hint: "03", run: jump("missions") },
      { id: "services", label: "Go to Services", hint: "04", run: jump("services") },
      { id: "contact", label: "Open contact", hint: "05", run: jump("contact") },
      { id: "email", label: "Email me", hint: "mailto", run: () => (window.location.href = `mailto:${site.email}`) },
      { id: "github", label: "Open GitHub", hint: "↗", run: () => window.open(site.github, "_blank", "noopener") },
      { id: "cv", label: "Open résumé (PDF)", hint: "pdf", run: () => window.open(site.resume, "_blank", "noopener") },
      { id: "theme", label: "Toggle light / dark theme", hint: "theme", run: onToggleTheme },
    ],
    [onToggleTheme],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement;
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      returnFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  // keep the keyboard selection visible when the list has to scroll
  useEffect(() => {
    const id = results[active]?.id;
    if (open && id) document.getElementById(`cmd-${id}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, results]);

  const run = (c?: Cmd) => {
    if (!c) return;
    onClose();
    // let the dialog unmount before scrolling so focus restore doesn't fight it
    setTimeout(c.run, 50);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[15vh]"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: reduce ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onKeyDown={onKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-line-strong bg-elev shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 focus-within:border-accent">
              <span className="font-mono text-accent" aria-hidden="true">
                &gt;
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or run a command…"
                aria-label="Command"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
                className="palette-input h-12 w-full bg-transparent font-mono text-sm text-ink placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted">esc</kbd>
            </div>
            <ul id="cmd-list" role="listbox" data-lenis-prevent className="thin-scroll max-h-[calc(85vh-5rem)] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-muted">No matching command</li>}
              {results.map((c, i) => (
                <li
                  key={c.id}
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(c)}
                  className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 ${
                    i === active ? "bg-accent text-accent-ink" : "text-ink"
                  }`}
                >
                  <span>{c.label}</span>
                  <span className={`font-mono text-xs ${i === active ? "text-accent-ink" : "text-muted"}`}>{c.hint}</span>
                </li>
              ))}
            </ul>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
