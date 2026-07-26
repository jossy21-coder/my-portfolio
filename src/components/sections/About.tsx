"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="About"
            title="Yosef Mihiret"
            description="Full-stack developer and AI integration specialist."
            className="mb-0 lg:sticky lg:top-28"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-base leading-relaxed text-[var(--muted)]"
          >
            <p>
              I&apos;m Yosef Mihiret — a full-stack developer who builds web products that feel
              polished on the surface and intelligent underneath. From React and Next.js frontends
              to Python backends and OpenAI-powered features, I focus on shipping systems that
              stay maintainable long after launch.
            </p>
            <p>
              My work spans e-commerce with memory-aware support bots, document RAG with source
              citations, and multi-agent automation pipelines. I care about readable code, responsive
              design, and integrating AI only where it creates real leverage — not noise.
            </p>
            <p>
              Based in {siteConfig.location}, I work {siteConfig.remote.toLowerCase()}. Whether
              you need a landing page, a full-stack app, or an AI layer on top of your product,
              I bring a calm, structured approach from brief to deployment.
            </p>

            <div className="flex items-center gap-2 pt-2 text-sm text-[var(--accent)]">
              <MapPin className="h-4 w-4" />
              <span>
                {siteConfig.location} · {siteConfig.remote}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
