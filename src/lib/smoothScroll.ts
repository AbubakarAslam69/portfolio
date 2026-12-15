import type Lenis from "lenis";

/** Height of the fixed status bar plus breathing room (matches scroll-padding-top in index.css). */
const OFFSET = -72;

let lenis: Lenis | null = null;

/**
 * Starts Lenis smooth scrolling after first paint (so it never delays load).
 * Skipped when the visitor prefers reduced motion. Returns a cleanup function.
 */
export function initSmoothScroll(): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  let cancelled = false;
  const start = async () => {
    const { default: Lenis } = await import("lenis");
    if (cancelled) return;
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1, // lower = smoother and slower to catch up
      wheelMultiplier: 1,
      anchors: { offset: OFFSET }, // handles <a href="#section"> links
    });
  };
  const timer = window.setTimeout(start, 300); // after first paint

  return () => {
    cancelled = true;
    window.clearTimeout(timer);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to an element by id, smoothly. Uses Lenis when running, the browser otherwise. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: OFFSET });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
