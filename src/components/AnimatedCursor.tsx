import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CURSOR_STATES, type CursorKind } from "@/data/cursorStates";

/**
 * Animated Windows cursor set (the theme's .ani files, converted to sprites by
 * scripts/ani2sprite.cjs). Browsers can't use animated cursors natively, so a
 * sprite follows the pointer. Each state has its own animation, timing and
 * click point (hotspot) taken from the original .ani file.
 *
 * States: normal, link, text, working, busy, help, unavailable, precision,
 * handwriting, alternate, person, pin, move, vertical, horizontal, diagonal1, diagonal2.
 * Add data-cursor="<state>" to any element to pick one explicitly.
 *
 * The native cursor is hidden only once the sprite is mounted and positioned, and only
 * for fine pointers without prefers-reduced-motion. Everyone else gets the static
 * .cur fallbacks from index.css.
 */

const SCALE = 1; // 1 = native 32px like a normal Windows cursor; 1.25 = 40px

const LINK_SEL = "a, button, summary, [role='option'], [role='button'], label, select";
const TEXT_SEL = "input:not([type='checkbox']):not([type='radio']):not([type='submit']), textarea";

/** Which cursor an element wants: explicit data-cursor, busy, disabled, text field, link, default. */
function kindFor(t: Element | null): CursorKind {
  if (!t?.closest) return "normal";
  const explicit = t.closest("[data-cursor]")?.getAttribute("data-cursor");
  if (explicit && explicit in CURSOR_STATES) return explicit as CursorKind;
  if (t.closest("[aria-busy='true']")) return "working";
  if (t.closest(":disabled, [aria-disabled='true']")) return "unavailable";
  if (t.closest(TEXT_SEL)) return "text";
  if (t.closest(LINK_SEL)) return "link";
  return "normal";
}

export default function AnimatedCursor() {
  const [active, setActive] = useState(false);
  const [kind, setKind] = useState<CursorKind>("normal");
  const box = useRef<HTMLDivElement>(null);
  const kindRef = useRef<CursorKind>("normal");
  const pos = useRef({ x: -100, y: -100 });
  const inside = useRef(true);

  const place = () => {
    const el = box.current;
    if (!el) return;
    const [hx, hy] = CURSOR_STATES[kindRef.current].hotspot;
    el.style.transform = `translate(${pos.current.x - hx * SCALE}px, ${pos.current.y - hy * SCALE}px)`;
    el.style.opacity = inside.current ? "1" : "0";
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;
    let shown = false;

    const refreshKind = (t: Element | null) => {
      const next = kindFor(t);
      if (next !== kindRef.current) {
        kindRef.current = next;
        setKind(next);
      }
    };

    const onMove = (e: PointerEvent | MouseEvent) => {
      if ("pointerType" in e && e.pointerType === "touch") return;
      pos.current = { x: e.clientX, y: e.clientY };
      inside.current = true;
      refreshKind(e.target as Element | null);

      if (!shown) {
        shown = true;
        setActive(true); // sprite mounts, then the layout effect below places it
        const warm = () =>
          (Object.keys(CURSOR_STATES) as CursorKind[]).forEach((k) => {
            const i = new Image();
            i.src = `/cursors/${k}.png`;
          });
        "requestIdleCallback" in window ? window.requestIdleCallback(warm) : setTimeout(warm, 500);
        return;
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(place);
    };
    const onLeave = () => {
      inside.current = false;
      place();
    };

    // A state can change under a still pointer (e.g. a form starts sending), so also watch attributes.
    const mo = new MutationObserver(() => refreshKind(document.elementFromPoint(pos.current.x, pos.current.y)));
    mo.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-busy", "disabled", "aria-disabled", "data-cursor"],
    });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Place the sprite as soon as it exists, then (and only then) hide the native cursor.
  useLayoutEffect(() => {
    if (!active) return;
    place();
    document.documentElement.classList.add("sprite-cursor");
    return () => document.documentElement.classList.remove("sprite-cursor");
  }, [active]);

  // Hotspot differs per state, so re-place when the state changes.
  useLayoutEffect(() => {
    if (active) place();
  }, [kind, active]);

  if (!active) return null;

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0" style={{ willChange: "transform" }}>
      <div
        key={kind}
        className={`cs-${kind}`}
        style={{ imageRendering: "pixelated", transform: `scale(${SCALE})`, transformOrigin: "0 0" }}
      />
    </div>
  );
}
