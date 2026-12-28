"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ui/project-card";
import {
  portfolioPageCopy,
  type Project,
  type ProjectDiscipline,
  type ProjectIndustry,
} from "@/content/portfolio";

type PortfolioGridProps = {
  projects: readonly Project[];
  disciplines: readonly ProjectDiscipline[];
  industries: readonly ProjectIndustry[];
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

export function PortfolioGrid({ projects, disciplines, industries }: PortfolioGridProps) {
  const copy = portfolioPageCopy.filters;
  const [discipline, setDiscipline] = useState<"All" | ProjectDiscipline>("All");
  const [industry, setIndustry] = useState<"All" | ProjectIndustry>("All");

  const filtered = useMemo(
    () =>
      projects.filter(
        (project) =>
          (discipline === "All" || project.discipline === discipline) &&
          (industry === "All" || project.industry === industry),
      ),
    [projects, discipline, industry],
  );

  const hasFilters = discipline !== "All" || industry !== "All";
  const clearFilters = () => {
    setDiscipline("All");
    setIndustry("All");
  };

  return (
    <div>
      <div className="flex flex-col gap-6">
        <div>
          <p id="discipline-filter-label" className="text-eyebrow font-semibold uppercase text-text-muted">
            {copy.disciplineLabel}
          </p>
          <div
            role="group"
            aria-labelledby="discipline-filter-label"
            className="mt-3 flex flex-wrap gap-2"
          >
            <FilterPill
              label={copy.allLabel}
              count={projects.length}
              active={discipline === "All"}
              onClick={() => setDiscipline("All")}
            />
            {disciplines.map((item) => (
              <FilterPill
                key={item}
                label={item}
                count={projects.filter((project) => project.discipline === item).length}
                active={discipline === item}
                onClick={() => setDiscipline(item)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label
              htmlFor="industry-filter"
              className="block text-eyebrow font-semibold uppercase text-text-muted"
            >
              {copy.industryLabel}
            </label>
            <select
              id="industry-filter"
              value={industry}
              onChange={(event) => setIndustry(event.target.value as "All" | ProjectIndustry)}
              className="mt-2 block min-h-11 rounded-full border border-border bg-surface px-4 py-2 text-sm text-primary"
            >
              <option value="All">{copy.allLabel}</option>
              {industries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
            >
              {copy.clearLabel}
            </button>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="mt-8 text-sm text-text-muted">
        {copy.showingLabel} {filtered.length} {filtered.length === 1 ? copy.resultsSingular : copy.resultsPlural}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} linkLabel={portfolioPageCopy.cardLinkLabel} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="text-body text-primary/78">{portfolioPageCopy.empty}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
          >
            {copy.clearLabel}
          </button>
        </div>
      )}
    </div>
  );
}
