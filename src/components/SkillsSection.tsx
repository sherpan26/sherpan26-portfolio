"use client";

import { motion } from "framer-motion";
import { Blocks, BrainCircuit, Code2, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const categoryIcons = {
  code: Code2,
  blocks: Blocks,
  wrench: Wrench,
  brain: BrainCircuit,
} as const;

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Toolbox"
          title="Tech Ecosystem"
          subtitle="The languages, frameworks, and platforms I build with — straight from the work above."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.icon];
            return (
              <Reveal key={category.id} delay={(index % 2) * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group glass-card h-full p-6 transition-colors duration-300 hover:border-forest-400/60 sm:p-7 dark:hover:border-forest-500/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl rounded-tr-md bg-forest-600/10 text-forest-700 transition-colors duration-300 group-hover:bg-forest-600 group-hover:text-cream-soft dark:bg-forest-500/15 dark:text-forest-300 dark:group-hover:bg-forest-500 dark:group-hover:text-forest-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-ink dark:text-cream-soft">
                        {category.title}
                      </h3>
                      <p className="text-xs text-ink-mute dark:text-moss-300/80">
                        {category.blurb}
                      </p>
                    </div>
                  </div>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${category.title} skills`}
                  >
                    {category.skills.map((skill) => (
                      <li key={skill} className="tech-pill cursor-default">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
