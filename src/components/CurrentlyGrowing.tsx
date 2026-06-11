"use client";

import { motion } from "framer-motion";
import { BookOpen, CheckCircle2, Sprout, Trees } from "lucide-react";
import { growingCards, type GrowingCard } from "@/data/growing";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const growingIcons = {
  sprout: Sprout,
  book: BookOpen,
  trees: Trees,
} as const;

const toneStyles: Record<
  GrowingCard["tone"],
  { card: string; icon: string; check: string }
> = {
  green: {
    card: "border-forest-200/70 bg-forest-50/70 dark:border-forest-800/60 dark:bg-forest-950/50",
    icon: "bg-forest-600/10 text-forest-700 dark:bg-forest-500/15 dark:text-forest-300",
    check: "text-forest-600 dark:text-forest-400",
  },
  sand: {
    card: "border-sand-200/80 bg-sand-100/70 dark:border-sand-300/20 dark:bg-[#1a1a10]/60",
    icon: "bg-sand-300/30 text-[#8a6d2f] dark:bg-sand-300/15 dark:text-sand-300",
    check: "text-[#a3842f] dark:text-sand-300",
  },
};

export default function CurrentlyGrowing() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          align="center"
          eyebrow="Get to know me"
          title="Currently Growing"
          subtitle="What I'm building, learning, and enjoying right now — because good software comes from a growing person."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {growingCards.map((card, index) => {
            const Icon = growingIcons[card.icon];
            const tone = toneStyles[card.tone];
            return (
              <Reveal key={card.id} delay={index * 0.12}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`h-full rounded-3xl border p-7 shadow-card backdrop-blur-sm ${tone.card}`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl rounded-bl-md ${tone.icon}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink dark:text-cream-soft">
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft dark:text-moss-300"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${tone.check}`}
                          aria-hidden="true"
                        />
                        {item}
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
