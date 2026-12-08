"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/lib/data/projects";
import type { Locale } from "@/lib/i18n/config";

type Filter = "all" | ProjectCategory;

export function ProjectBrowser({
  projects,
  lang,
  filters,
  note,
  empty,
  summaries,
  industries,
}: {
  projects: Project[];
  lang: Locale;
  filters: Record<string, string>;
  note: string;
  empty: string;
  summaries: Record<string, string>;
  industries: Record<string, string>;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter, projects],
  );

  return (
    <div>
      <div role="tablist" aria-label={filters.all} className="flex gap-2 overflow-x-auto pb-2">
        <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
          {filters.all}
        </FilterButton>
        {projectCategories.map((category) => (
          <FilterButton key={category.id} active={filter === category.id} onClick={() => setFilter(category.id)}>
            {filters[category.id] ?? category.label}
          </FilterButton>
        ))}
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{note}</p>
      {visible.length === 0 ? (
        <p className="mt-10 border border-dashed border-line px-6 py-12 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-8 border-t border-line">
          {visible.map((project) => (
            <li key={project.slug} className="border-b border-line">
              <Link href={`/${lang}/projects/${project.slug}`} className="group grid gap-2 py-6 md:grid-cols-12 md:items-baseline">
                <h2 className="text-2xl tracking-tight group-hover:text-accent md:col-span-4">{project.name}</h2>
                <p className="text-sm text-faint md:col-span-3">{industries[project.slug] ?? project.industry}</p>
                <p className="text-sm leading-6 text-muted md:col-span-5">{summaries[project.slug] ?? project.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={
        active
          ? "shrink-0 bg-foreground px-3 py-2 text-sm text-white"
          : "shrink-0 bg-white px-3 py-2 text-sm text-muted ring-1 ring-line"
      }
    >
      {children}
    </button>
  );
}
