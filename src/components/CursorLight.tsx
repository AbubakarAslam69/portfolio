import { useEffect, useRef } from "react";

/**
 * Soft light that follows the cursor, plus a per-panel spotlight
 * (sets --mx/--my on the hovered .panel). Sits behind content (z -1),
 * very low opacity, so text legibility is never affected.
 * Disabled for touch devices and prefers-reduced-motion.
 */
export default function CursorLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
          ref.current.style.opacity = "1";
        }
        const panel = (e.target as HTMLElement).closest<HTMLElement>(".panel");
        if (panel) {
          const r = panel.getBoundingClientRect();
          panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
          panel.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 h-[600px] w-[600px] opacity-0 transition-opacity duration-500"
      style={{
        background: "radial-gradient(circle, var(--glow) 0%, transparent 60%)",
        willChange: "transform",
      }}
    />
  );
}
