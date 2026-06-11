"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BookOpenText,
  CalendarDays,
  Github,
  Leaf,
  Sparkles,
} from "lucide-react";
import type { FeaturedProject } from "@/data/projects";

const featuredIcons = {
  sparkles: Sparkles,
  activity: Activity,
} as const;

type FeaturedProjectCardProps = {
  project: FeaturedProject;
  /** Mirrors the layout so consecutive cards alternate */
  flip?: boolean;
  onOpenCaseStudy: () => void;
};

/** Large showcase card for resume-headline projects. */
export default function FeaturedProjectCard({
  project,
  flip = false,
  onOpenCaseStudy,
}: FeaturedProjectCardProps) {
  const Icon = featuredIcons[project.icon];

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="group glass-card grid overflow-hidden transition-shadow duration-300 hover:shadow-lift lg:grid-cols-[0.85fr_1.15fr]"
    >
      {/* Stylized "browser window" thumbnail */}
      <div className={`p-3 lg:p-4 ${flip ? "lg:order-2 lg:pl-0" : "lg:pr-0"}`}>
        <div
          className={`relative h-full min-h-[200px] overflow-hidden rounded-2xl bg-gradient-to-br ${project.thumbGradient}`}
        >
          <div className="flex items-center gap-1.5 px-4 pt-3.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="ml-2 hidden h-4 flex-1 rounded-full bg-white/10 sm:block" />
          </div>

          <div className="relative px-5 pb-6 pt-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <Icon
              className="absolute -right-4 -top-2 h-28 w-28 text-white/[0.07]"
              aria-hidden="true"
            />
            <p className="font-serif text-2xl font-semibold text-cream-soft">
              {project.thumbHeadline}
            </p>
            <p className="mt-1 text-xs text-cream/70">{project.thumbSub}</p>

            {/* Abstract UI skeleton */}
            <div className="mt-6 space-y-2" aria-hidden="true">
              <div className="flex gap-2">
                <div className="h-12 flex-1 rounded-lg bg-white/10 p-2">
                  <div className="h-1.5 w-3/4 rounded-full bg-white/25" />
                  <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/15" />
                </div>
                <div className="h-12 flex-1 rounded-lg bg-white/10 p-2">
                  <div className="h-1.5 w-2/3 rounded-full bg-white/25" />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/15" />
                </div>
                <div className="flex h-12 w-12 items-end gap-1 rounded-lg bg-white/10 p-2">
                  <div className="w-1.5 rounded-full bg-moss-300/70" style={{ height: "40%" }} />
                  <div className="w-1.5 rounded-full bg-moss-300/80" style={{ height: "70%" }} />
                  <div className="w-1.5 rounded-full bg-moss-300" style={{ height: "100%" }} />
                </div>
              </div>
              <div className="hidden h-10 rounded-lg bg-white/[0.07] p-2 lg:block">
                <div className="h-1.5 w-5/6 rounded-full bg-white/20" />
                <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className={`flex flex-col p-6 sm:p-7 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-forest-600/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-forest-700 dark:bg-forest-500/15 dark:text-forest-300"
            >
              {tag}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-ink-mute dark:text-moss-300/80">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {project.dates}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-ink dark:text-cream-soft">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-moss-300">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2">
          {project.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-2.5 text-sm leading-relaxed text-ink-soft dark:text-moss-300"
            >
              <Leaf
                className="mt-1 h-3.5 w-3.5 shrink-0 text-forest-500 dark:text-forest-400"
                aria-hidden="true"
              />
              {bullet}
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li key={tech} className="tech-pill">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-soft transition-colors hover:bg-forest-600"
          >
            <BookOpenText className="h-4 w-4" aria-hidden="true" />
            Case Study
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-forest-300 px-5 py-2.5 text-sm font-semibold text-forest-800 transition-colors hover:border-forest-500 hover:bg-forest-50 dark:border-forest-700 dark:text-forest-200 dark:hover:bg-forest-950"
            aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest-300 px-5 py-2.5 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-50 dark:border-forest-700 dark:text-forest-200 dark:hover:bg-forest-950"
            >
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center rounded-full border border-dashed border-forest-300/80 px-4 py-2 text-xs font-medium text-ink-mute dark:border-forest-700 dark:text-moss-300/80">
              Demo coming soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
