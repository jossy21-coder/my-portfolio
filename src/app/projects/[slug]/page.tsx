import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — ${siteConfig.firstName}`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to work
          </Link>
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--fg)]"
          >
            {siteConfig.firstName}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--accent)]">{project.subtitle}</p>
        <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>

        <div className="mt-10 space-y-8">
          {(
            [
              ["Challenge", project.challenge],
              ["Approach", project.approach],
              ["Result", project.result],
            ] as const
          ).map(([label, body]) => (
            <section key={label}>
              <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--accent)]">
                {label}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{body}</p>
            </section>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--accent)]">
            Built with
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap gap-3 border-t border-[var(--border)] pt-8">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-4 w-4" />
              Live demo
            </a>
          )}
          <a
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Inquiry about ${project.title}`)}&body=${encodeURIComponent(`Hi Yosef,\n\nI'd like to discuss ${project.title}.\n\n`)}`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Discuss this project
          </a>
        </div>
      </main>
    </div>
  );
}
