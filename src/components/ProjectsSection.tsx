"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { featuredProjects, miniProjects, type FeaturedProject } from "@/data/projects";
import { site } from "@/data/site";
import FeaturedProjectCard from "@/components/ProjectCard";
import MiniProjectCard from "@/components/MiniProjectCard";
import CaseStudyModal from "@/components/CaseStudyModal";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function ProjectsSection() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<FeaturedProject | null>(
    null
  );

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

        <div className="space-y-7">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <FeaturedProjectCard
                project={project}
                flip={index % 2 === 1}
                onOpenCaseStudy={() => setActiveCaseStudy(project)}
              />
            </Reveal>
          ))}
        </div>

        {/* More projects */}
        <Reveal className="mt-16">
          <div className="mb-8 flex items-center gap-4">
            <h3 className="shrink-0 font-serif text-2xl font-semibold text-ink dark:text-cream-soft">
              More Projects
            </h3>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-forest-300/80 to-transparent dark:from-forest-700"
            />
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {miniProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 0.08}>
              <MiniProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
