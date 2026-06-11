"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Briefcase,
  GraduationCap,
  Leaf,
  MapPin,
  Rocket,
  Send,
} from "lucide-react";
import { site } from "@/data/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.65, 0.36, 1] },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  // Gentle parallax: the visual drifts slightly slower than the page
  const sceneY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 36]);
  const cardsY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 60]);

  return (
    <section
      id="home"
      className="relative flex overflow-hidden pb-24 pt-32 sm:pt-36 lg:min-h-[100svh] lg:items-center lg:py-28"
    >
      {/* Ambient background: soft glow + topographic lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-radial"
      />
      <TopoLines className="pointer-events-none absolute -right-24 -top-24 h-[34rem] w-[34rem] text-forest-600/[0.08] dark:text-forest-300/[0.06]" />
      <TopoLines className="pointer-events-none absolute -bottom-40 -left-32 h-[30rem] w-[30rem] text-forest-600/[0.07] dark:text-forest-300/[0.05]" />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* ——— Left: copy ——— */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50/80 px-4 py-1.5 text-xs font-medium tracking-wide text-forest-700 dark:border-forest-800 dark:bg-forest-950/60 dark:text-forest-300">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              {site.tagline}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl dark:text-cream-soft"
          >
            {site.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 text-base font-medium text-forest-700 sm:text-lg dark:text-forest-300"
          >
            {site.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-balance leading-relaxed text-ink-soft dark:text-moss-300"
          >
            {site.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft dark:text-moss-300"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="h-4 w-4 text-forest-600 dark:text-forest-400"
                aria-hidden="true"
              />
              {site.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap
                className="h-4 w-4 text-forest-600 dark:text-forest-400"
                aria-hidden="true"
              />
              {site.education.degree} · {site.education.graduation} · GPA{" "}
              {site.education.gpa}
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <HeroButton href="#projects" variant="solid" icon={Rocket}>
              View Projects
            </HeroButton>
            <HeroButton href="#experience" variant="outline" icon={Briefcase}>
              Experience
            </HeroButton>
            <HeroButton href="#connect" variant="outline" icon={Send}>
              Connect
            </HeroButton>
          </motion.div>

          <motion.a
            variants={item}
            href="#projects"
            className="group mt-12 inline-flex items-center gap-2.5 text-sm text-ink-mute transition-colors hover:text-forest-700 dark:text-moss-300 dark:hover:text-forest-300"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-200 transition-colors group-hover:border-forest-400 dark:border-forest-800">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </span>
            Scroll to explore
          </motion.a>
        </motion.div>

        {/* ——— Right: illustration + floating cards ——— */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <motion.div
            style={{ y: sceneY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.65, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] border border-white/60 shadow-lift dark:border-white/10"
          >
            <ForestScene />
          </motion.div>

          {/* Floating cards drift slightly faster for depth.
              `absolute inset-0` keeps the layer's box identical to the
              illustration so the cards stay anchored once the transform
              becomes their containing block. */}
          <motion.div
            style={{ y: cardsY }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="absolute -left-3 bottom-10 sm:-left-8"
            >
              <div className={reduceMotion ? "" : "animate-float"}>
                <CodeCard />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute -top-5 right-2 sm:right-6"
            >
              <div className={reduceMotion ? "" : "animate-float-slow"}>
                <PurposeCard />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="absolute -bottom-7 right-4 sm:right-0"
            >
              <div className={reduceMotion ? "" : "animate-float"}>
                <IncomingCard />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ——————————————————— Pieces ——————————————————— */

function HeroButton({
  href,
  variant,
  icon: Icon,
  children,
}: {
  href: string;
  variant: "solid" | "outline";
  icon: typeof Rocket;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 ${
        variant === "solid"
          ? "bg-forest-700 text-cream-soft shadow-glow-green hover:bg-forest-600"
          : "border border-forest-300 bg-white/40 text-forest-800 hover:border-forest-500 hover:bg-forest-50 dark:border-forest-700 dark:bg-transparent dark:text-forest-200 dark:hover:bg-forest-950"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </motion.a>
  );
}

/** Layered mountain & pine illustration with a rising sun. */
function ForestScene() {
  return (
    <svg
      viewBox="0 0 600 460"
      role="img"
      aria-label="Stylized illustration of forested mountains under a rising sun"
      className="block h-auto w-full"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef2e4" />
          <stop offset="100%" stopColor="#d7e3cd" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f4e9c2" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#f4e9c2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="460" fill="url(#sky)" />

      {/* Topographic contour accents */}
      <g fill="none" stroke="#52704a" strokeOpacity="0.14" strokeWidth="1.5">
        <path d="M380 40c60-18 140-12 200 14" />
        <path d="M370 70c70-22 160-14 230 18" />
        <path d="M360 100c80-26 180-16 260 22" />
      </g>

      {/* Sun */}
      <circle cx="452" cy="120" r="86" fill="url(#sunGlow)" />
      <circle cx="452" cy="120" r="38" fill="#eeddb2" />

      {/* Birds */}
      <g stroke="#3c5438" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M212 96c6-7 14-7 20 0M232 96c6-7 14-7 20 0" />
        <path d="M286 64c5-6 12-6 17 0M303 64c5-6 12-6 17 0" />
      </g>

      {/* Back ridge */}
      <path
        d="M0 268 C 90 188, 170 196, 250 240 C 330 284, 410 196, 480 208 C 540 218, 580 244, 600 252 L 600 460 L 0 460 Z"
        fill="#a9bd97"
      />
      {/* Mid ridge */}
      <path
        d="M0 318 C 80 254, 160 262, 240 300 C 320 338, 420 252, 500 280 C 550 297, 585 308, 600 312 L 600 460 L 0 460 Z"
        fill="#7c9468"
      />

      {/* Pines on the mid ridge */}
      <g fill="#43603c">
        <Pine x={84} y={300} s={1.1} />
        <Pine x={130} y={312} s={0.85} />
        <Pine x={388} y={296} s={1} />
        <Pine x={432} y={306} s={0.8} />
        <Pine x={508} y={304} s={1.05} />
      </g>

      {/* Front ridge */}
      <path
        d="M0 392 C 100 336, 190 348, 280 376 C 380 408, 470 344, 560 366 C 580 371, 595 376, 600 378 L 600 460 L 0 460 Z"
        fill="#3f5c39"
      />
      <g fill="#2c4427">
        <Pine x={48} y={386} s={1.25} />
        <Pine x={208} y={392} s={0.95} />
        <Pine x={258} y={400} s={1.2} />
        <Pine x={478} y={384} s={1.15} />
        <Pine x={530} y={394} s={0.9} />
      </g>

      {/* Foreground */}
      <path
        d="M0 436 C 140 414, 320 446, 600 424 L 600 460 L 0 460 Z"
        fill="#22351f"
      />
    </svg>
  );
}

/** Simple three-tier pine tree, positioned at (x, y = trunk base), scale s. */
function Pine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2.6" y="-4" width="5.2" height="12" rx="1.5" />
      <path d="M0 -58 L17 -30 L9 -30 L22 -8 L-22 -8 L-9 -30 L-17 -30 Z" />
    </g>
  );
}

function CodeCard() {
  return (
    <div className="w-[230px] rounded-2xl border border-white/10 bg-forest-950/95 p-4 font-mono text-[11px] leading-relaxed shadow-lift backdrop-blur-md sm:w-[250px]">
      <div className="mb-3 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e0907a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e4cd87]" />
        <span className="h-2.5 w-2.5 rounded-full bg-moss-400" />
      </div>
      <pre className="text-moss-300">
        <code>
          <span className="text-sand-300">const</span>{" "}
          <span className="text-cream-soft">builder</span> = (){" "}
          <span className="text-sand-300">=&gt;</span> ({"{"}
          {"\n"}
          {"  "}purpose: <span className="text-[#cbe3b4]">&apos;impact&apos;</span>,{"\n"}
          {"  "}code: <span className="text-[#cbe3b4]">&apos;clean&apos;</span>,{"\n"}
          {"  "}mindset: <span className="text-[#cbe3b4]">&apos;growth&apos;</span>,{"\n"}
          {"}"});
        </code>
      </pre>
    </div>
  );
}

function PurposeCard() {
  return (
    <div className="rounded-2xl border border-white/50 bg-white/70 px-4 py-3 shadow-soft backdrop-blur-md dark:border-white/10 dark:bg-night-card/90">
      <div className="flex items-center gap-2 text-xs font-medium text-ink-soft dark:text-moss-300">
        <Leaf className="h-3.5 w-3.5 text-forest-600 dark:text-forest-300" />
        Building with purpose
      </div>
      <svg viewBox="0 0 120 36" className="mt-2 h-9 w-28" aria-hidden="true">
        <polyline
          points="2,30 22,24 42,27 62,16 82,19 102,8 118,4"
          fill="none"
          stroke="#527d49"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="118" cy="4" r="3" fill="#527d49" />
      </svg>
    </div>
  );
}

function IncomingCard() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/70 px-4 py-3 shadow-soft backdrop-blur-md dark:border-white/10 dark:bg-night-card/90">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600/15 text-forest-700 dark:bg-forest-500/20 dark:text-forest-300">
        <Briefcase className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-medium text-ink-soft dark:text-moss-300">
          Incoming Java Developer Intern
        </p>
        <p className="font-serif text-lg font-bold leading-tight text-ink dark:text-cream-soft">
          Fiserv · Summer 2026
        </p>
      </div>
    </div>
  );
}

/** Concentric topographic contour rings used as a background accent. */
function TopoLines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M200 60c80 0 140 60 140 140s-60 140-140 140S60 280 60 200 120 60 200 60z" />
        <path d="M200 92c62 0 108 46 108 108s-46 108-108 108S92 262 92 200 138 92 200 92z" />
        <path d="M200 124c44 0 76 32 76 76s-32 76-76 76-76-32-76-76 32-76 76-76z" />
        <path d="M200 156c26 0 44 18 44 44s-18 44-44 44-44-18-44-44 18-44 44-44z" />
        <path d="M200 184c10 0 16 6 16 16s-6 16-16 16-16-6-16-16 6-16 16-16z" />
      </g>
    </svg>
  );
}
