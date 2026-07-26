"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import type { NeedFilter } from "@/data/site";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { NeedPicker } from "@/components/sections/NeedPicker";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ProjectsProps = {
  projects: Project[];
  needFilter: NeedFilter;
  onNeedChange: (value: NeedFilter) => void;
};

export function Projects({ projects, needFilter, onNeedChange }: ProjectsProps) {
  const [active, setActive] = useState<Project | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close]);

  return (
    <section id="work" className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that ship"
          description="Full-stack apps, AI integrations, and polished frontends — each built to solve a real problem."
        />

        <NeedPicker value={needFilter} onChange={onNeedChange} compact />

        {projects.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-[var(--border)] px-6 py-12 text-center text-[var(--muted)]">
            No projects match this filter yet. Try another category or reach out — WordPress builds aren&apos;t listed here.
          </p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {projects.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group relative"
              >
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="w-full text-left"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 group-hover:border-[var(--accent)]/40 group-hover:shadow-[0_0_40px_-12px_var(--accent)]">
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(circle at 80% 20%, ${project.accent}18, transparent 60%)`,
                      }}
                    />

                    <div className="relative">
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--fg)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--accent)]">{project.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                        {project.summary}
                      </p>

                      {/* Stack hover reveal */}
                      <div className="mt-5 flex flex-wrap gap-1.5 opacity-70 transition-opacity group-hover:opacity-100">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[var(--bg)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 5 && (
                          <span className="rounded-md bg-[var(--bg)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--muted)]">
                            +{project.stack.length - 5}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <>
            <motion.button
              type="button"
              aria-label="Close project details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed left-1/2 top-1/2 z-[91] max-h-[90vh] w-[min(92vw,640px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl"
            >
              <div className="sticky top-0 flex items-start justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)]/95 p-5 backdrop-blur-xl">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--fg)]">
                    {active.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--accent)]">{active.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-6 p-5">
                {(
                  [
                    ["Challenge", active.challenge],
                    ["Approach", active.approach],
                    ["Result", active.result],
                  ] as const
                ).map(([label, body]) => (
                  <div key={label}>
                    <h4 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--accent)]">
                      {label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{body}</p>
                  </div>
                ))}

                <div>
                  <h4 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--accent)]">
                    Built with
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className={cn(
                          "rounded-full border border-[var(--border)] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]",
                        )}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  {active.live && (
                    <a
                      href={active.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live demo
                    </a>
                  )}
                  <Link
                    href={`/projects/${active.slug}`}
                    onClick={close}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Full case study
                  </Link>
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Inquiry about ${active.title}`)}&body=${encodeURIComponent(`Hi Yosef,\n\nI'd like to discuss ${active.title}.\n\n`)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Discuss this project
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
