"use client";

import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Github, Mail, Phone, Send, Youtube } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FormState = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const emailjsConfigured = Boolean(serviceId && templateId && publicKey);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const from_name = String(data.get("from_name") ?? "").trim();
    const from_email = String(data.get("from_email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!from_name || !from_email || !message) {
      setFormState("error");
      setErrorMessage("Please fill in all fields.");
      return;
    }

    if (!emailjsConfigured) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${from_name}`);
      const body = encodeURIComponent(`From: ${from_name} (${from_email})\n\n${message}`);
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      return;
    }

    setFormState("sending");
    setErrorMessage("");

    try {
      await emailjs.send(
        serviceId!,
        templateId!,
        {
          from_name,
          from_email,
          message,
          reply_to: from_email,
          to_name: "Yosef Mihiret",
        },
        { publicKey: publicKey! },
      );
      setFormState("success");
      form.reset();
    } catch {
      setFormState("error");
      setErrorMessage("Something went wrong. Please email me directly.");
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something intelligent"
          description="Tell me about your project — I'll get back to you within 24 hours."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
            >
              <Mail className="h-5 w-5 text-[var(--accent)]" />
              <div>
                <p className="text-xs text-[var(--muted)]">Email</p>
                <p className="text-sm text-[var(--fg)]">{siteConfig.email}</p>
              </div>
            </a>

            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
            >
              <Phone className="h-5 w-5 text-[var(--accent)]" />
              <div>
                <p className="text-xs text-[var(--muted)]">Phone</p>
                <p className="text-sm text-[var(--fg)]">{siteConfig.phone}</p>
              </div>
            </a>

            <div className="flex flex-wrap gap-3">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href={siteConfig.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>

            {!emailjsConfigured && (
              <p className="text-xs text-[var(--muted)]">
                EmailJS not configured — form will open your mail client as fallback.
              </p>
            )}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="from_name" className="mb-1.5 block text-xs text-[var(--muted)]">
                  Name
                </label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--fg)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="from_email" className="mb-1.5 block text-xs text-[var(--muted)]">
                  Email
                </label>
                <input
                  id="from_email"
                  name="from_email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--fg)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs text-[var(--muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--fg)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="Tell me about your project…"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={formState === "sending"}
              className={cn(
                "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 sm:w-auto",
              )}
            >
              <Send className="h-4 w-4" />
              {formState === "sending" ? "Sending…" : "Send message"}
            </button>

            {formState === "success" && (
              <p className="mt-4 text-sm text-[var(--accent)]">
                Message sent — thank you! I&apos;ll be in touch soon.
              </p>
            )}
            {formState === "error" && (
              <p className="mt-4 text-sm text-red-400">
                {errorMessage || "Something went wrong."}{" "}
                <a href={`mailto:${siteConfig.email}`} className="underline">
                  Email me directly
                </a>
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
