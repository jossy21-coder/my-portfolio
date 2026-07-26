import { Github, Youtube } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

function ExternalIcon({ label }: { label: string }) {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold uppercase text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
      {label.slice(0, 2)}
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)]">
          {siteConfig.footerLine}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href={siteConfig.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Upwork"
          >
            <ExternalIcon label="Up" />
          </Link>
          <Link
            href={siteConfig.links.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fiverr"
          >
            <ExternalIcon label="Fi" />
          </Link>
          <Link
            href={siteConfig.links.twine}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twine"
          >
            <ExternalIcon label="Tw" />
          </Link>
          <Link
            href={siteConfig.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Youtube className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {siteConfig.location} · {siteConfig.remote}
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
