"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ui/project-card";
import {
  portfolioPageCopy,
  type Project,
  type ProjectCategory,
} from "@/content/portfolio";

type PortfolioGridProps = {
  projects: readonly Project[];
  categories: readonly ProjectCategory[];
};

function FilterPill({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-primary bg-primary text-white"
          : "border-border bg-surface text-primary/75 hover:border-primary/30 hover:text-primary"
      }`}
    >
      {label}
      <span className={`text-xs ${active ? "text-white/70" : "text-text-muted"}`}>{count}</span>
    </button>
  );
}

export function PortfolioGrid({ projects, categories }: PortfolioGridProps) {
  const copy = portfolioPageCopy.filters;
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");

  const filtered = useMemo(
    () => projects.filter((project) => category === "All" || project.category === category),
    [projects, category],
  );

  const clearFilter = () => setCategory("All");

  return (
    <div>
      <div>
        <p id="category-filter-label" className="text-eyebrow font-semibold uppercase text-text-muted">
          {copy.categoryLabel}
        </p>
        <div
          role="group"
          aria-labelledby="category-filter-label"
          className="mt-3 flex flex-wrap gap-2"
        >
          <FilterPill
            label={copy.allLabel}
            count={projects.length}
            active={category === "All"}
            onClick={() => setCategory("All")}
          />
          {categories.map((item) => (
            <FilterPill
              key={item}
              label={item}
              count={projects.filter((project) => project.category === item).length}
              active={category === item}
              onClick={() => setCategory(item)}
            />
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <p aria-live="polite" className="shrink-0 text-sm text-text-muted">
          {copy.showingLabel} {filtered.length}{" "}
          {filtered.length === 1 ? copy.resultsSingular : copy.resultsPlural}
        </p>
        <p className="max-w-[62ch] text-sm text-text-muted">{portfolioPageCopy.conceptNote}</p>
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} linkLabel={portfolioPageCopy.cardLinkLabel} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="text-body text-primary/78">{portfolioPageCopy.empty}</p>
          <button
            type="button"
            onClick={clearFilter}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
          >
            {copy.clearLabel}
          </button>
        </div>
      )}
    </div>
  );
}
