"use client";

import { motion } from "motion/react";
import {
  Activity,
  BookOpenText,
  CalendarDays,
  Github,
  Leaf,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import type { FeaturedProject } from "@/data/projects";
import TiltCard from "@/components/TiltCard";

const featuredIcons = {
  sparkles: Sparkles,
  activity: Activity,
  utensils: UtensilsCrossed,
} as const;

/** Shared `layoutId` prefix so the card banner can morph into the modal hero. */
export const bannerLayoutId = (slug: string) => `project-banner-${slug}`;

/**
 * Gradient "browser window" banner. Rendered both on the card and at the top
 * of the case-study modal with a matching `layoutId`, so Motion morphs one
 * into the other when the modal opens.
 */
export function ProjectBanner({
  project,
  className = "",
}: {
  project: FeaturedProject;
  className?: string;
}) {
  const Icon = featuredIcons[project.icon];

  return (
    <motion.div
      layoutId={bannerLayoutId(project.slug)}
      className={`relative overflow-hidden bg-gradient-to-br ${project.thumbGradient} ${className}`}
    >
      <motion.div layout="position" className="flex items-center gap-1.5 px-4 pt-3.5">
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="ml-2 hidden h-4 flex-1 rounded-full bg-white/10 sm:block" />
      </motion.div>

      <motion.div layout="position" className="relative px-5 pb-6 pt-5">
        <Icon
          className="absolute -right-4 -top-2 h-28 w-28 text-white/[0.07]"
          aria-hidden="true"
        />
        <p className="font-serif text-2xl font-semibold text-cream-soft">
          {project.thumbHeadline}
        </p>
        <p className="mt-1 text-xs text-cream/70">{project.thumbSub}</p>
      </motion.div>
    </motion.div>
  );
}

/* ——————————————— Product mockups (decorative previews) ——————————————— */

const DINING_HALLS = ["Busch", "Livingston", "Neilson", "The Atrium"];

/** Macro progress row used in the "Today's Fuel" mini card. */
function MacroBar({ label, width }: { label: string; width: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-3 text-[8px] font-bold text-white/60">{label}</span>
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
        <span className="block h-full rounded-full bg-white/75" style={{ width }} />
      </span>
    </div>
  );
}

/** Rutgers Dining AI preview: halls, Today's Fuel macros, goal-matched plate. */
function DiningPreview() {
  return (
    <>
      <div className="flex flex-wrap gap-1.5">
        {DINING_HALLS.map((hall) => (
          <span
            key={hall}
            className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-white/75"
          >
            {hall}
          </span>
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white/10 p-2.5">
          <p className="text-[9px] font-semibold uppercase tracking-wide text-white/80">
            Today&apos;s Fuel
          </p>
          <div className="mt-2 space-y-1.5">
            <MacroBar label="P" width="72%" />
            <MacroBar label="C" width="48%" />
            <MacroBar label="F" width="61%" />
          </div>
        </div>

        <div className="flex flex-col rounded-lg bg-white/10 p-2.5">
          <p className="text-[9px] font-semibold uppercase tracking-wide text-white/80">
            Goal-matched plate
          </p>
          <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/30" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-white/20" />
          <span className="mt-auto inline-flex w-fit items-center rounded-full bg-cream-soft/90 px-2 py-0.5 text-[8px] font-bold text-[#7e1626]">
            Add to log
          </span>
        </div>
      </div>

      {/* Week-at-a-glance calendar strip */}
      <div className="mt-2 hidden items-center gap-1 lg:flex">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              i === 3 ? "bg-cream-soft/90" : "bg-white/15"
            }`}
          />
        ))}
      </div>
    </>
  );
}

const SCORECARD_ROWS = [
  { label: "Hook", score: 84 },
  { label: "Pacing", score: 73 },
  { label: "Packaging", score: 88 },
  { label: "SEO", score: 69 },
];

/** Creator's Hub preview: overall score, category rows, analyze bar. */
function ScorecardPreview() {
  return (
    <>
      <div className="grid grid-cols-[3.5rem_1fr] gap-2">
        <div className="flex flex-col items-center justify-center rounded-lg bg-white/10 p-2">
          <span className="font-serif text-2xl font-bold leading-none text-cream-soft">
            81
          </span>
          <span className="mt-1 text-[7px] font-semibold uppercase tracking-[0.14em] text-white/60">
            Overall
          </span>
        </div>

        <div className="space-y-1.5 rounded-lg bg-white/10 p-2.5">
          {SCORECARD_ROWS.map(({ label, score }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="w-12 truncate text-[8px] font-medium text-white/70">
                {label}
              </span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                <span
                  className="block h-full rounded-full bg-moss-300/90"
                  style={{ width: `${score}%` }}
                />
              </span>
              <span className="w-5 text-right text-[8px] font-bold text-white/80">
                {score}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* URL input + analyze CTA */}
      <div className="mt-2 flex items-center gap-2">
        <span className="h-6 flex-1 rounded-full bg-white/10" />
        <span className="rounded-full bg-[#e25555] px-2.5 py-1 text-[8px] font-bold text-white">
          Analyze Video
        </span>
      </div>
    </>
  );
}

const previews = {
  dining: DiningPreview,
  scorecard: ScorecardPreview,
} as const;

type FeaturedProjectCardProps = {
  project: FeaturedProject;
  /** Mirrors the layout so consecutive cards alternate */
  flip?: boolean;
  onOpenCaseStudy: () => void;
};

/** Large project-profile card for resume-headline projects. */
export default function FeaturedProjectCard({
  project,
  flip = false,
  onOpenCaseStudy,
}: FeaturedProjectCardProps) {
  const Preview = previews[project.mockup];

  return (
    <TiltCard className="group glass-card relative grid overflow-hidden transition-shadow duration-300 hover:shadow-lift lg:grid-cols-[0.85fr_1.15fr]">
      {/* Product preview — clicking it opens the case study */}
      <div className={`p-3 lg:p-4 ${flip ? "lg:order-2 lg:pl-0" : "lg:pr-0"}`}>
        <button
          type="button"
          onClick={onOpenCaseStudy}
          aria-label={`Open ${project.title} case study`}
          className="relative block h-full min-h-[300px] w-full overflow-hidden rounded-2xl text-left sm:min-h-[260px]"
        >
          <ProjectBanner
            project={project}
            className="absolute inset-0 h-full w-full rounded-2xl"
          />

          {/* Mockup pinned below the banner headline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 px-5 pb-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          >
            <Preview />
          </div>
        </button>
      </div>

      {/* Project profile */}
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

        {/* Title + summary + bullets open the case study too */}
        <button
          type="button"
          onClick={onOpenCaseStudy}
          className="mt-3 block rounded-xl text-left"
          aria-label={`Open ${project.title} case study`}
        >
          <h3 className="font-serif text-2xl font-semibold text-ink transition-colors group-hover:text-forest-700 sm:text-3xl dark:text-cream-soft dark:group-hover:text-forest-200">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft dark:text-moss-300">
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
        </button>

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
    </TiltCard>
  );
}
