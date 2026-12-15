import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { initSmoothScroll } from "@/lib/smoothScroll";
import StatusBar from "@/components/StatusBar";
import CursorLight from "@/components/CursorLight";
import AnimatedCursor from "@/components/AnimatedCursor";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Stack from "@/sections/Stack";
import Missions from "@/sections/Missions";
import Services from "@/sections/Services";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

const CommandPalette = lazy(() => import("@/components/CommandPalette"));

export default function App() {
  const { theme, toggle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false); // keep mounted after first open so focus restores
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    if (paletteOpen) setPaletteLoaded(true);
  }, [paletteOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.matches?.("input, textarea, select, [contenteditable]");
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <CursorLight />
      <AnimatedCursor />
      <StatusBar theme={theme} onToggleTheme={toggle} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <About />
        <Stack />
        <Missions />
        <Services />
        <Contact />
      </main>
      <Footer />
      {(paletteOpen || paletteLoaded) && (
        <Suspense fallback={<div className="fixed inset-0 z-[69]" data-cursor="busy" aria-hidden="true" />}>
          <CommandPalette open={paletteOpen} onClose={closePalette} onToggleTheme={toggle} />
        </Suspense>
      )}
    </>
  );
}
