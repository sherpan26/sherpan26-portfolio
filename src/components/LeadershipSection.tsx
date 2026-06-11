"use client";

import { motion } from "framer-motion";
import { CalendarDays, Flag, Leaf, ShieldCheck } from "lucide-react";
import { leadershipRoles } from "@/data/leadership";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const leadershipIcons = {
  shield: ShieldCheck,
  flag: Flag,
} as const;

export default function LeadershipSection() {
  return (
    <section id="leadership" className="scroll-mt-24 pb-20 sm:pb-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Campus & community"
          title="Leadership"
          subtitle="Engineering is a team sport — here's where I practice the people side."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {leadershipRoles.map((role, index) => {
            const Icon = leadershipIcons[role.icon];
            return (
              <Reveal key={role.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="glass-card h-full p-6 transition-colors duration-300 hover:border-forest-400/60 dark:hover:border-forest-500/50"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl rounded-bl-md bg-forest-600/10 text-forest-700 dark:bg-forest-500/15 dark:text-forest-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-ink dark:text-cream-soft">
                          {role.role}
                        </h3>
                        <p className="text-sm font-medium text-forest-700 dark:text-forest-300">
                          {role.organization}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50/70 px-3 py-1 text-xs font-medium text-forest-700 dark:border-forest-800 dark:bg-forest-950/60 dark:text-forest-300">
                      <CalendarDays className="h-3 w-3" aria-hidden="true" />
                      {role.dates}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {role.bullets.map((bullet) => (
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
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
