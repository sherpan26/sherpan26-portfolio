"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  ChevronDown,
  Code2,
  GraduationCap,
  Leaf,
  MapPin,
  Sprout,
  Users,
} from "lucide-react";
import { experiences, type Experience } from "@/data/experiences";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const experienceIcons = {
  code: Code2,
  leaf: Sprout,
  users: Users,
  graduation: GraduationCap,
} as const;

export default function ExperienceTimeline() {
  // Most recent role starts expanded
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null);

  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Where I've worked"
          title="Experience"
          subtitle="Internships, teaching, and technical leadership — click a role to see the details."
        />

        <ol className="relative ml-5 space-y-5 sm:ml-7">
          {/* Timeline rail */}
          <span
            aria-hidden="true"
            className="absolute -left-5 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-forest-500 via-forest-300 to-transparent sm:-left-7 dark:from-forest-400 dark:via-forest-700"
          />

          {experiences.map((experience, index) => (
            <Reveal key={experience.id} delay={index * 0.08}>
              <TimelineItem
                experience={experience}
                isOpen={openId === experience.id}
                onToggle={() =>
                  setOpenId((current) =>
                    current === experience.id ? null : experience.id
                  )
                }
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineItem({
  experience,
  isOpen,
  onToggle,
}: {
  experience: Experience;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = experienceIcons[experience.icon];
  const panelId = `experience-panel-${experience.id}`;

  return (
    <li className="relative">
      {/* Node on the rail */}
      <span
        aria-hidden="true"
        className={`absolute -left-5 top-6 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-cream transition-colors duration-300 sm:-left-7 dark:border-night ${
          isOpen
            ? "bg-forest-600 text-cream-soft shadow-glow-green"
            : "bg-forest-100 text-forest-700 dark:bg-forest-900 dark:text-forest-300"
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>

      <div
        className={`glass-card ml-4 overflow-hidden transition-shadow duration-300 sm:ml-6 ${
          isOpen ? "shadow-lift" : ""
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full flex-wrap items-center justify-between gap-3 px-6 py-5 text-left"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-serif text-lg font-semibold text-ink sm:text-xl dark:text-cream-soft">
                {experience.role}
              </h3>
              {experience.status === "incoming" && (
                <span className="rounded-full bg-forest-600 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-cream-soft dark:bg-forest-500 dark:text-forest-950">
                  Incoming
                </span>
              )}
            </div>
            <p className="mt-0.5 text-sm font-medium text-forest-700 dark:text-forest-300">
              {experience.organization}
              <span className="ml-2 inline-flex items-center gap-1 font-normal text-ink-mute dark:text-moss-300/80">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {experience.location}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50/70 px-3 py-1 text-xs font-medium text-forest-700 dark:border-forest-800 dark:bg-forest-950/60 dark:text-forest-300">
              <CalendarDays className="h-3 w-3" aria-hidden="true" />
              {experience.dates}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 text-ink-mute transition-transform duration-300 dark:text-moss-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.21, 0.65, 0.36, 1] }}
            >
              <div className="border-t border-forest-200/50 px-6 pb-6 pt-4 dark:border-forest-800/50">
                <ul className="space-y-2.5">
                  {experience.bullets.map((bullet) => (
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
                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label="Technologies and skills"
                >
                  {experience.tech.map((tech) => (
                    <li key={tech} className="tech-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}
