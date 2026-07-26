"use client";

import { motion } from "framer-motion";
import { journeySteps } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The stack"
          title="From interface to intelligence"
          description="Every layer of the product — designed to feel cohesive, not bolted on."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]/40"
            >
              <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--fg)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {step.body}
              </p>
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
