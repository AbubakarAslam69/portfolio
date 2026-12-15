import { site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 font-mono text-sm text-muted sm:flex-row">
        <p>
          © {year} {site.name}
        </p>
        <a href="#top" data-cursor="alternate" className="hover:text-accent">
          ↑ Back to top
        </a>
      </div>
    </footer>
  );
}
