"use client";

import { motion } from "framer-motion";
import { workflow } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowIWork() {
  return (
    <section id="process" className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Process"
          title="How I work"
          description="A calm, structured path from brief to shipped product — with AI integrated where it creates leverage."
        />

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent sm:block"
          />

          <div className="space-y-8">
            {workflow.map((item, index) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex gap-6 sm:pl-12"
              >
                <span className="absolute left-0 hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-elevated)] font-[family-name:var(--font-mono)] text-xs text-[var(--accent)] sm:flex">
                  {item.step}
                </span>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-1">
                  <div className="mb-2 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)] sm:hidden">
                    {item.step}
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--fg)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
