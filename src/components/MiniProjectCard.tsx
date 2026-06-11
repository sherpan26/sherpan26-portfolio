"use client";

import { motion } from "framer-motion";
import {
  Car,
  ClipboardList,
  Cpu,
  Github,
  Radar,
  SquareTerminal,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { MiniProject } from "@/data/projects";

const miniIcons: Record<MiniProject["icon"], LucideIcon> = {
  utensils: UtensilsCrossed,
  clipboard: ClipboardList,
  car: Car,
  cpu: Cpu,
  terminal: SquareTerminal,
  radar: Radar,
};

/** Compact card for the "More Projects" grid. */
export default function MiniProjectCard({ project }: { project: MiniProject }) {
  const Icon = miniIcons[project.icon];

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group glass-card flex h-full flex-col p-5 transition-colors duration-300 hover:border-forest-400/60 dark:hover:border-forest-500/50"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl rounded-tr-sm bg-forest-600/10 text-forest-700 transition-colors duration-300 group-hover:bg-forest-600 group-hover:text-cream-soft dark:bg-forest-500/15 dark:text-forest-300 dark:group-hover:bg-forest-500 dark:group-hover:text-forest-950">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-forest-600/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-forest-700 dark:bg-forest-500/15 dark:text-forest-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <h4 className="mt-3.5 font-serif text-lg font-semibold leading-snug text-ink dark:text-cream-soft">
        {project.title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-moss-300">
        {project.description}
      </p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
        {project.tech.map((tech) => (
          <li key={tech} className="tech-pill">
            {tech}
          </li>
        ))}
      </ul>

      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-forest-700 transition-colors hover:text-forest-500 dark:text-forest-300 dark:hover:text-forest-200"
        aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        View on GitHub
      </a>
    </motion.article>
  );
}
