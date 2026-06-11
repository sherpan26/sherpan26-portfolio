"use client";

import { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  featuredProjects,
  miniProjects,
  matchesFilter,
  type FeaturedProject,
  type ProjectFilter,
} from "@/data/projects";
import { site } from "@/data/site";
import FeaturedProjectCard from "@/components/ProjectCard";
import MiniProjectCard from "@/components/MiniProjectCard";
import CaseStudyModal from "@/components/CaseStudyModal";
import ProjectFilters from "@/components/ProjectFilters";
import SectionHeading from "@/components/SectionHeading";

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const cardExit = { opacity: 0, scale: 0.96, transition: { duration: 0.2 } };

export default function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState<FeaturedProject | null>(
    null
  );

  const itemVariants: Variants = useMemo(
    () =>
      reduceMotion
        ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
        : {
            hidden: { opacity: 0, y: 24, scale: 0.96 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: "spring", stiffness: 260, damping: 26, mass: 0.9 },
            },
          },
    [reduceMotion]
  );

  const visibleFeatured = useMemo(
    () => featuredProjects.filter((p) => matchesFilter(p, filter)),
    [filter]
  );
  const visibleMini = useMemo(
    () => miniProjects.filter((p) => matchesFilter(p, filter)),
    [filter]
  );
  const isEmpty = visibleFeatured.length === 0 && visibleMini.length === 0;

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="Resume-headline work first, then a shelf of smaller builds — from AI products to systems programming."
          action={
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest-700 transition-colors hover:text-forest-500 dark:text-forest-300 dark:hover:text-forest-200"
            >
              View all on GitHub
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          }
        />

        <div className="mb-9">
          <ProjectFilters active={filter} onChange={setFilter} />
        </div>

        {/* Featured stack — staggered in, filtered with layout-aware exits */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleFeatured.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                variants={itemVariants}
                exit={cardExit}
              >
                <FeaturedProjectCard
                  project={project}
                  flip={index % 2 === 1}
                  onOpenCaseStudy={() => setActiveCaseStudy(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More projects */}
        <AnimatePresence initial={false}>
          {visibleMini.length > 0 && (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8 mt-16 flex items-center gap-4">
                <h3 className="shrink-0 font-serif text-2xl font-semibold text-ink dark:text-cream-soft">
                  More Projects
                </h3>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-forest-300/80 to-transparent dark:from-forest-700"
                />
              </div>

              <motion.div
                layout
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {visibleMini.map((project) => (
                    <motion.div
                      key={project.slug}
                      layout
                      variants={itemVariants}
                      exit={cardExit}
                    >
                      <MiniProjectCard project={project} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state — only reachable if a category has no projects yet */}
        <AnimatePresence>
          {isEmpty && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-dashed border-forest-300/70 px-6 py-10 text-center text-sm text-ink-mute dark:border-forest-700 dark:text-moss-300/80"
            >
              No projects in this category yet — check back soon.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
