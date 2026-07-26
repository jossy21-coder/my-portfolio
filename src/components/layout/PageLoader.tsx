"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePageReady } from "@/components/providers/PageReadyProvider";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const { markReady } = usePageReady();
  const finished = useRef(false);

  useEffect(() => {
    const minMs = reduce ? 200 : 1500;
    const start = performance.now();
    let fallbackTimer: number | undefined;
    let dismissTimer: number | undefined;

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minMs - elapsed);
      dismissTimer = window.setTimeout(() => {
        markReady();
        setVisible(false);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      fallbackTimer = window.setTimeout(finish, minMs + 400);
    }

    return () => {
      window.removeEventListener("load", finish);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (dismissTimer) window.clearTimeout(dismissTimer);
    };
  }, [reduce, markReady]);

  useEffect(() => {
    if (visible) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="page-loader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.25 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          aria-busy="true"
          role="status"
        >
          <div className="relative flex w-[min(88vw,280px)] flex-col items-center gap-8 sm:w-[320px]">
            <motion.div
              className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.18),transparent_65%)] blur-2xl"
              animate={
                reduce
                  ? undefined
                  : { opacity: [0.35, 0.7, 0.35], scale: [0.92, 1.05, 0.92] }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden
            />

            <div className="relative overflow-hidden">
              <motion.p
                className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--fg)] sm:text-5xl"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                YOSEF
              </motion.p>
              <motion.span
                aria-hidden
                className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent"
                initial={{ x: "-120%" }}
                animate={reduce ? { opacity: 0 } : { x: ["-120%", "220%"] }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut",
                  delay: 0.12,
                  repeat: 1,
                  repeatDelay: 0.08,
                }}
              />
            </div>

            <div className="relative h-px w-full overflow-hidden rounded-full bg-[var(--border)]">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[var(--accent)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: reduce ? 0.2 : 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>

            <motion.p
              className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-[var(--muted)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
            >
              Loading
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
