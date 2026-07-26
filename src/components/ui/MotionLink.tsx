"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type MotionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  showExternalIcon?: boolean;
};

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

function isSpecial(href: string) {
  return href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:");
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors";

const variants = {
  primary:
    "bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] shadow-[0_0_24px_-4px_var(--accent)]",
  ghost:
    "border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
};

export function MotionLink({
  href,
  children,
  variant = "primary",
  className,
  showExternalIcon = true,
}: MotionLinkProps) {
  const classes = cn(baseStyles, variants[variant], className);
  const external = isExternal(href);

  const content = (
    <>
      {children}
      {external && showExternalIcon && <ExternalLink className="h-3.5 w-3.5 opacity-70" />}
    </>
  );

  if (isSpecial(href) || external) {
    return (
      <motion.a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link href={href} className={classes}>
        {content}
      </Link>
    </motion.div>
  );
}
