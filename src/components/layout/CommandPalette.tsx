"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Folder, LayoutGrid, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

type CommandItem = {
  id: string;
  label: string;
  hint?: string;
  group: "Sections" | "Projects";
  action: () => void;
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = siteConfig.nav.map((item) => ({
      id: `section-${item.id}`,
      label: item.label,
      hint: "Section",
      group: "Sections",
      action: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      hint: project.subtitle,
      group: "Projects",
      action: () => {
        router.push(`/projects/${project.slug}`);
        onClose();
      },
    }));

    return [...sections, ...projectItems];
  }, [onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const runActive = useCallback(() => {
    filtered[activeIndex]?.action();
  }, [filtered, activeIndex]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        runActive();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered.length, onClose, runActive]);

  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    filtered.forEach((item) => {
      groups[item.group] ??= [];
      groups[item.group].push(item);
    });
    return groups;
  }, [filtered]);

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close command palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-[18%] z-[101] w-[min(92vw,560px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or project…"
                className="flex-1 bg-transparent text-sm text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
              />
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[min(50vh,360px)] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">
                  No matches found.
                </p>
              ) : (
                Object.entries(grouped).map(([group, groupItems]) => (
                  <div key={group} className="mb-2">
                    <p className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                      {group}
                    </p>
                    {groupItems.map((item) => {
                      flatIndex += 1;
                      const index = flatIndex;
                      const active = index === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={item.action}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                            active
                              ? "bg-[var(--accent)]/15 text-[var(--fg)]"
                              : "text-[var(--muted)] hover:bg-[var(--surface)]",
                          )}
                        >
                          {item.group === "Sections" ? (
                            <LayoutGrid className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                          ) : (
                            <Folder className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">
                              {item.label}
                            </span>
                            {item.hint && (
                              <span className="block truncate text-xs opacity-70">
                                {item.hint}
                              </span>
                            )}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return {
    open,
    openPalette: () => setOpen(true),
    closePalette: () => setOpen(false),
  };
}
