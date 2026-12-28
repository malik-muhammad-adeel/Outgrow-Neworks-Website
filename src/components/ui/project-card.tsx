import Link from "next/link";
import type { Project } from "@/content/portfolio";

function initials(title: string) {
  return title
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function CardArrow() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#EEF3F9]"
    >
      <svg
        className="absolute inset-0 h-full w-full text-accent/25"
        viewBox="0 0 400 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="330" cy="60" r="90" />
        <circle cx="330" cy="60" r="140" />
        <path d="M0 240h400M0 270h400M40 0v300" />
      </svg>
      <span className="relative font-serif text-6xl text-primary">{initials(project.title)}</span>
      <span className="absolute left-5 top-5 text-eyebrow font-semibold uppercase text-accent">
        {project.discipline}
      </span>
    </div>
  );
}

export function ProjectCard({ project, linkLabel }: { project: Project; linkLabel: string }) {
  return (
    <article className="h-full">
      <Link
        href={`/portfolio/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors hover:border-primary/30 focus-visible:border-primary/30"
      >
        <ProjectCover project={project} />
        <div className="flex flex-1 flex-col p-6 lg:p-7">
          <p className="text-eyebrow font-medium uppercase text-text-muted">{project.industry}</p>
          <h3 className="mt-3 font-serif text-h3 text-primary">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-primary/72">{project.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-accent">
            {linkLabel}
            <CardArrow />
          </span>
        </div>
      </Link>
    </article>
  );
}
