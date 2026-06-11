"use client";

import { Leaf } from "lucide-react";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  /** Small uppercase kicker above the title */
  eyebrow?: string;
  /** Optional action rendered on the right (e.g. "View all →") */
  action?: ReactNode;
  align?: "left" | "center";
};

export default function SectionHeading({
  title,
  subtitle,
  eyebrow,
  action,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal>
      <div
        className={`mb-10 flex flex-wrap items-end gap-4 sm:mb-12 ${
          centered ? "flex-col items-center text-center" : "justify-between"
        }`}
      >
        <div className={centered ? "flex flex-col items-center" : "min-w-0 flex-1"}>
          {eyebrow ? (
            <p
              className={`mb-2.5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-forest-600 dark:text-forest-400 ${
                centered ? "justify-center text-center" : "pl-12"
              }`}
            >
              <span aria-hidden="true" className="h-px w-6 bg-forest-400/60 dark:bg-forest-500/60" />
              {eyebrow}
            </p>
          ) : null}
          <div
            className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full rounded-tr-none bg-forest-600/15 text-forest-600 dark:bg-forest-500/20 dark:text-forest-300"
            >
              <Leaf className="h-4 w-4" />
            </span>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl dark:text-cream-soft">
              {title}
            </h2>
            {/* Hairline seats the heading into the section */}
            {!centered && <span aria-hidden="true" className="heading-rule ml-3 hidden sm:block" />}
          </div>
          {subtitle ? (
            <p
              className={`mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base dark:text-moss-300 ${
                centered ? "text-center" : ""
              }`}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
        {action}
      </div>
    </Reveal>
  );
}
