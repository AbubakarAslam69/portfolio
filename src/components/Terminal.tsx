import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export type TermLine = { kind: "cmd" | "out"; text: string };

/** Fake terminal that types its lines out. Calls onDone when finished. */
export default function Terminal({
  lines,
  onDone,
  title = "abubakar@dev: ~",
}: {
  lines: TermLine[];
  onDone?: () => void;
  title?: string;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState<string[]>(() => (reduce ? lines.map((l) => l.text) : []));
  const [done, setDone] = useState(!!reduce);

  useEffect(() => {
    if (reduce) {
      onDone?.();
      return;
    }
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    (async () => {
      for (let i = 0; i < lines.length; i++) {
        const { kind, text } = lines[i];
        if (kind === "cmd") {
          for (let c = 1; c <= text.length; c++) {
            if (cancelled) return;
            setShown((s) => {
              const n = [...s];
              n[i] = text.slice(0, c);
              return n;
            });
            await wait(38);
          }
          await wait(260);
        } else {
          setShown((s) => {
            const n = [...s];
            n[i] = text;
            return n;
          });
          await wait(380);
        }
      }
      if (!cancelled) {
        setDone(true);
        onDone?.();
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const typingIndex = done ? -1 : shown.length - 1;

  return (
    <div className="panel hud overflow-hidden" role="img" aria-label="Terminal introduction">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">{title}</span>
      </div>
      <div className="min-h-[15rem] space-y-1.5 p-5 font-mono text-[0.95rem] leading-relaxed sm:text-base">
        {lines.map((l, i) =>
          shown[i] === undefined ? null : (
            <p key={i} className={l.kind === "cmd" ? "text-ink" : "pl-4 text-muted"}>
              {l.kind === "cmd" && <span className="mr-2 text-accent">$</span>}
              {shown[i]}
              {i === typingIndex && <span className="caret" aria-hidden="true" />}
            </p>
          ),
        )}
        {done && (
          <p className="text-ink">
            <span className="mr-2 text-accent">$</span>
            <span className="caret" aria-hidden="true" />
          </p>
        )}
      </div>
    </div>
  );
}
