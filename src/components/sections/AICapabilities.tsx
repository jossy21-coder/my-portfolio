"use client";

import { motion } from "framer-motion";
import { Bot, Brain, Sparkles } from "lucide-react";
import { aiCapabilities } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Bot, Brain, Sparkles];

export function AICapabilities() {
  return (
    <section id="ai" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Intelligence layer"
          title="AI that earns its place"
          description="Not AI for the sake of it — systems that remember, cite sources, and automate real workflows."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {aiCapabilities.map((capability, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <motion.article
                key={capability.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8"
              >
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--accent)]/10 blur-2xl"
                />
                <div className="relative">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--fg)]">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {capability.body}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
