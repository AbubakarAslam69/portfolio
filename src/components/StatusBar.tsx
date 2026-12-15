import { site } from "@/data/site";
import { useClock } from "@/hooks/useClock";

type Props = { theme: "dark" | "light"; onToggleTheme: () => void; onOpenPalette?: () => void };

export default function StatusBar({ theme, onToggleTheme, onOpenPalette }: Props) {
  const time = useClock(site.timezone);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md"
      role="banner"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 font-mono text-xs sm:text-sm">
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#top" className="font-bold tracking-wider text-ink">
            AA<span className="text-accent">://</span>HQ
          </a>
          <span className="flex items-center gap-2 text-muted">
            <span className="status-dot" aria-hidden="true" />
            <span className="sm:hidden">{site.available ? "Available" : "Booked"}</span>
            <span className="hidden sm:inline">
              {site.available ? "Available for freelance: Yes" : "Booked"}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <span className="text-muted" aria-label={`Local time ${time}`}>
            <span className="hidden sm:inline">PKT </span>
            <time className="tabular-nums text-ink">{time}</time>
          </span>
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              data-cursor="help"
              className="hidden rounded-md border border-line px-2 py-1 text-muted hover:border-accent hover:text-ink sm:block"
              aria-label="press / to open command palette"
            >
              press <kbd className="text-accent">/</kbd>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-md border border-line px-2 py-1 hover:border-accent"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "☾ dark" : "☀ light"}
          </button>
        </div>
      </div>
    </header>
  );
}
