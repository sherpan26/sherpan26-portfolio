"use client";

import { motion } from "motion/react";
import { projectFilters, type ProjectFilter } from "@/data/projects";

type ProjectFiltersProps = {
  active: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

const PILL_SPRING = { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 };

/** Filter chip row with a shared-layout pill that glides to the active chip. */
export default function ProjectFilters({ active, onChange }: ProjectFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {projectFilters.map((filter) => {
        const isActive = filter === active;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            aria-pressed={isActive}
            className={`relative isolate rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
              isActive
                ? "text-cream-soft"
                : "border border-forest-200/80 bg-white/50 text-forest-700 hover:border-forest-400 hover:bg-forest-50 dark:border-forest-800 dark:bg-night-card/60 dark:text-forest-200 dark:hover:border-forest-600"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-pill"
                transition={PILL_SPRING}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-forest-700 shadow-soft dark:bg-forest-600"
              />
            )}
            {filter}
          </button>
        );
      })}
    </div>
  );
}
