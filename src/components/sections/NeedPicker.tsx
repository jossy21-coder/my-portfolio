"use client";

import { motion } from "framer-motion";
import type { NeedFilter } from "@/data/site";
import { needOptions } from "@/data/site";
import { cn } from "@/lib/utils";

type NeedPickerProps = {
  value: NeedFilter;
  onChange: (value: NeedFilter) => void;
  compact?: boolean;
};

export function NeedPicker({ value, onChange, compact = false }: NeedPickerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(compact ? "mt-2" : "mt-10")}
    >
      <p className="mb-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
        Filter by need
      </p>
      <div
        className="flex flex-wrap gap-2"
        role="listbox"
        aria-label="Filter projects by need"
      >
        {needOptions.map((option, index) => {
          const active = value === option.id;
          return (
            <motion.button
              key={option.id}
              type="button"
              role="option"
              aria-selected={active}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: 0.08 + index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChange(option.id)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-xs transition-colors sm:px-4 sm:text-sm",
                active
                  ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)]/50 hover:text-[var(--fg)]",
              )}
            >
              {option.label}
            </motion.button>
          );
        })}
      </div>
      {value === "wordpress" ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 max-w-xl text-sm text-[var(--muted)]"
        >
          WordPress & Elementor builds are available as a service — case studies coming soon.
          Reach out and tell me about your site.
        </motion.p>
      ) : null}
    </motion.div>
  );
}
