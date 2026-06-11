"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clapperboard,
  FileText,
  FolderGit2,
  Play,
} from "lucide-react";
import { updates, type UpdateType } from "@/data/updates";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const typeMeta: Record<UpdateType, { label: string; icon: typeof Play }> = {
  video: { label: "Video", icon: Clapperboard },
  blog: { label: "Blog", icon: FileText },
  project: { label: "Project Update", icon: FolderGit2 },
};

export default function UpdatesSection() {
  return (
    <section id="updates" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Building in public"
          title="Latest Updates"
          subtitle="Videos, write-ups, and project breakdowns as I learn and build in public."
          action={
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 dark:text-forest-300">
              More coming soon
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {updates.map((update, index) => {
            const meta = typeMeta[update.type];
            const TypeIcon = meta.icon;
            // Cards become links only when an href is provided
            const Wrapper = (
              update.href ? motion.a : motion.article
            ) as typeof motion.a;

            return (
              <Reveal key={update.id} delay={(index % 3) * 0.1}>
                <Wrapper
                  {...(update.href
                    ? {
                        href: update.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": `${update.title} (opens in a new tab)`,
                      }
                    : {})}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group glass-card block h-full overflow-hidden transition-shadow duration-300 hover:shadow-lift"
                >
                  {/* Thumbnail */}
                  <div className="p-3 pb-0">
                    <div
                      className={`relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${update.thumbGradient}`}
                    >
                      {/* Faint ridge line for texture */}
                      <svg
                        viewBox="0 0 320 180"
                        className="absolute inset-0 h-full w-full"
                        aria-hidden="true"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0 140 C 50 100, 90 118, 130 130 C 180 145, 230 95, 280 112 L 320 124 L 320 180 L 0 180 Z"
                          fill="rgba(255,255,255,0.06)"
                        />
                      </svg>

                      <p className="absolute left-4 top-4 max-w-[55%] font-serif text-lg font-bold leading-tight text-cream-soft/90">
                        {update.thumbLabel}
                      </p>

                      {update.type === "video" && (
                        <>
                          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-forest-900 shadow-soft transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                          </span>
                          {update.duration && (
                            <span className="absolute bottom-3 left-3 rounded-md bg-forest-950/80 px-2 py-0.5 text-xs font-medium text-cream">
                              {update.duration}
                            </span>
                          )}
                        </>
                      )}

                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] font-semibold text-forest-900">
                        <TypeIcon className="h-3 w-3" aria-hidden="true" />
                        {meta.label}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-forest-700 dark:text-cream-soft dark:group-hover:text-forest-300">
                      {update.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-moss-300">
                      {update.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink-mute dark:text-moss-300/80">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {update.date}
                    </p>
                  </div>
                </Wrapper>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
