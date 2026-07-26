"use client";

import { motion } from "framer-motion";
import { services } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I deliver"
          title="Services"
          description="From polished interfaces to production backends and AI layers — scoped to what your product actually needs."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--fg)]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {service.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
