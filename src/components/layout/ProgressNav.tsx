"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function ProgressNav() {
  const [activeId, setActiveId] = useState<string>(siteConfig.nav[0]?.id ?? "");

  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex xl:right-8"
    >
      {siteConfig.nav.map((item) => {
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`Go to ${item.label}`}
            aria-current={active ? "true" : undefined}
            onClick={() => scrollTo(item.id)}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={cn(
                "pointer-events-none translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100",
                active && "translate-x-0 opacity-100",
              )}
            >
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                {item.label}
              </span>
            </span>
            <span className="relative flex h-8 w-3 items-center justify-center">
              <span
                className={cn(
                  "h-2 w-0.5 rounded-full bg-[var(--border)] transition-all duration-300",
                  active && "h-8 bg-[var(--accent)]",
                )}
              />
              {active && (
                <motion.span
                  layoutId="progress-dot"
                  className="absolute h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
                />
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
