import Image from "next/image";
import Link from "next/link";
import { portfolioPageCopy, type Project } from "@/content/portfolio";

const coverSizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw";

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

export function ProjectFallbackCover({ project }: { project: Project }) {
  const linkCount = project.links?.length ?? 0;
  const label =
    linkCount === 1 ? portfolioPageCopy.liveWebsiteSingular : portfolioPageCopy.liveWebsitePlural;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EEF3F9] p-5 sm:p-6"
    >
      <svg
        className="pointer-events-none absolute -right-20 -top-14 h-64 w-64 text-accent/10"
        viewBox="0 0 240 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="120" cy="120" r="60" />
        <circle cx="120" cy="120" r="90" />
        <circle cx="120" cy="120" r="118" />
      </svg>

      <div className="relative flex items-center gap-2">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-primary/20" />
          <span className="h-2 w-2 rounded-full bg-primary/20" />
          <span className="h-2 w-2 rounded-full bg-primary/20" />
        </span>
        <span className="h-2 max-w-[45%] w-24 rounded-full bg-primary/10" />
      </div>

      <div className="relative">
        <p className="font-serif text-5xl leading-none tracking-[-0.02em] text-primary sm:text-6xl">
          {linkCount > 0 ? linkCount : project.category}
        </p>
        <p className="mt-2.5 text-eyebrow font-semibold uppercase text-accent">{label}</p>
      </div>
    </div>
  );
}

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden bg-[#EEF3F9]">
      {project.cover ? (
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes={coverSizes}
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <ProjectFallbackCover project={project} />
      )}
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
          <div className="flex min-h-7 flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <p className="text-eyebrow font-medium uppercase text-text-muted">{project.category}</p>
            {project.concept ? (
              <span className="inline-flex items-center rounded-full border border-accent/25 bg-[#EEF3F9] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                {portfolioPageCopy.conceptBadge}
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 font-serif text-h3 text-primary">{project.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-primary/72">
            {project.summary}
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-accent">
            {linkLabel}
            <CardArrow />
          </span>
        </div>
      </Link>
    </article>
  );
}
