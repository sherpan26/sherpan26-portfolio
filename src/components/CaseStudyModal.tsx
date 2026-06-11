"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Github, Leaf, Sparkles, X } from "lucide-react";
import type { FeaturedProject } from "@/data/projects";
import { ProjectBanner } from "@/components/ProjectCard";

type CaseStudyModalProps = {
  project: FeaturedProject | null;
  onClose: () => void;
};

const CONTENT_SPRING = { type: "spring" as const, stiffness: 260, damping: 30, mass: 0.9 };

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  // Lock page scroll, move focus in, restore it on close, and wire up Escape.
  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-forest-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`case-study-title-${project.slug}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/40 bg-cream-soft shadow-lift sm:rounded-3xl dark:border-white/10 dark:bg-night-card"
          >
            {/* Hero banner — morphs up from the project card via shared layoutId */}
            <div className="relative">
              <ProjectBanner
                project={project}
                className="h-32 w-full rounded-t-3xl sm:h-36"
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-forest-950/40 text-cream-soft backdrop-blur-md transition-colors hover:bg-forest-950/70"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body content fades/slides in over the morphing banner */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...CONTENT_SPRING, delay: 0.08 }}
              className="space-y-7 px-6 py-7 sm:px-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-600 dark:text-forest-400">
                  Case Study · {project.dates}
                </p>
                <h3
                  id={`case-study-title-${project.slug}`}
                  className="mt-1 font-serif text-2xl font-semibold text-ink dark:text-cream-soft"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-moss-300">
                  {project.description}
                </p>
              </div>

              <Block heading="Problem">{project.caseStudy.problem}</Block>
              <Block heading="Solution">{project.caseStudy.solution}</Block>

              <div>
                <BlockHeading>Core Features</BlockHeading>
                <ul className="mt-2.5 space-y-2">
                  {project.caseStudy.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-soft dark:text-moss-300"
                    >
                      <Leaf
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-forest-500 dark:text-forest-400"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <BlockHeading>Tech Stack</BlockHeading>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li key={tech} className="tech-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <Block heading="Technical Challenge">
                {project.caseStudy.challenge}
              </Block>
              <Block heading="Impact">{project.caseStudy.impact}</Block>
              <Block heading="What I Learned">{project.caseStudy.learned}</Block>

              <div>
                <BlockHeading>Future Improvements</BlockHeading>
                <ul className="mt-2.5 space-y-2">
                  {project.caseStudy.future.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-soft dark:text-moss-300"
                    >
                      <Sparkles
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-forest-500 dark:text-forest-400"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer actions */}
              <div className="flex flex-wrap items-center gap-3 border-t border-forest-200/60 pt-6 dark:border-forest-800/60">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-cream-soft transition-colors hover:bg-forest-600"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View on GitHub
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
                  <span className="inline-flex items-center rounded-full border border-dashed border-forest-300 px-4 py-2 text-xs font-medium text-ink-mute dark:border-forest-700 dark:text-moss-300/80">
                    Demo coming soon
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BlockHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-600 dark:text-forest-400">
      {children}
    </h4>
  );
}

function Block({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <BlockHeading>{heading}</BlockHeading>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-moss-300">
        {children}
      </p>
    </div>
  );
}
