"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { MotionLink } from "@/components/ui/MotionLink";

export function Hero() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [11, -11]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-13, 13]), {
    stiffness: 200,
    damping: 24,
  });
  const glareX = useSpring(useTransform(rawX, [-0.5, 0.5], [10, 90]), {
    stiffness: 200,
    damping: 24,
  });
  const glareY = useSpring(useTransform(rawY, [-0.5, 0.5], [10, 90]), {
    stiffness: 200,
    damping: 24,
  });
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), transparent 55%)`;

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduceMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      rawX.set((e.clientX - rect.left) / rect.width - 0.5);
      rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [rawX, rawY, reduceMotion],
  );

  const onLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(45,212,191,0.18),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12),transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.08),transparent_70%)] blur-3xl"
      />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-[0.35]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 sm:gap-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div className="relative z-10 order-2 min-w-0 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.25em] text-[var(--accent)]"
          >
            Full-stack · AI integration
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-display)] text-[clamp(3rem,11vw,7.25rem)] font-bold leading-[0.9] tracking-tighter text-[var(--fg)]"
          >
            YOSEF
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:mt-8 sm:text-lg md:text-xl"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4"
          >
            <MotionLink href={`mailto:${siteConfig.email}`} variant="primary">
              Email me
            </MotionLink>
            <MotionLink href="#work" variant="ghost">
              View work
            </MotionLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto w-full max-w-[180px] sm:max-w-[220px] lg:order-2 lg:mx-0 lg:max-w-[260px] lg:justify-self-end"
          style={{ perspective: 1100 }}
        >
          <motion.div
            aria-hidden
            className="absolute -inset-5 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(45,212,191,0.32),transparent_65%)] blur-2xl sm:-inset-8"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.4, 0.7, 0.4], scale: [0.97, 1.03, 0.97] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            style={{
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative aspect-[4/5] w-full touch-pan-y"
          >
            <div
              className="absolute inset-0 overflow-hidden rounded-[1.25rem] border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_28px_80px_-28px_rgba(0,0,0,0.7)] sm:rounded-[1.6rem]"
              style={{ transform: "translateZ(28px)" }}
            >
              <Image
                src="/yosef.png"
                alt="Yosef Mihiret"
                fill
                priority
                sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 260px"
                className="object-cover object-[center_15%]"
              />
              {!reduceMotion ? (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                  style={{ background: glare }}
                />
              ) : null}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--bg)]/75 to-transparent"
              />
            </div>

            <motion.div
              aria-hidden
              className="absolute -bottom-2 left-5 right-5 h-7 rounded-full bg-black/35 blur-xl dark:bg-black/50"
              animate={
                reduceMotion
                  ? undefined
                  : { scaleX: [1, 1.06, 1], opacity: [0.35, 0.5, 0.35] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <p className="mt-5 text-center font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] lg:text-left">
            Yosef Mihiret · Remote-first
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 sm:block lg:bottom-8"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[var(--muted)]"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
