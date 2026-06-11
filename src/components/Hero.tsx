"use client";

import Image from "next/image";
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

const FOREST_IMG = "/images/misty-forest.webp";

/** Tiny inline placeholder so the photo fades in from mist, not from blank. */
const FOREST_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/2wBDAAICAgICAgMCAgMFAwMDBQYFBQUFBggGBgYGBggKCAgICAgICgoKCgoKCgoMDAwMDAwODg4ODg8PDw8PDw8PDw//2wBDAQICAgQEBAcEBAcQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAAQABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAQGB//EACIQAAICAQQBBQAAAAAAAAAAAAECAwQRAAUSIUEGEzFRYf/EABUBAQEAAAAAAAAAAAAAAAAAAAQF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECAxIhMf/aAAwDAQACEQMRAD8AwLZPVN7Z9vNCrZeKKVw0iKAQ/HBAOQfkVnTW+eqr2+1mfdLLTSrIWVnxnDgZHQHQ46/dGjUVwjlnXQpcP//Z";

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
  // Gentle parallax: backdrop sinks slowest, media card next, floating cards fastest
  const photoY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 80]);
  const sceneY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 36]);
  const cardsY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 60]);

  return (
    <section
      id="home"
      className="relative flex overflow-hidden bg-forest-950 pb-28 pt-32 sm:pt-36 lg:min-h-[100svh] lg:items-center lg:py-28"
    >
      {/* ——— Cinematic backdrop: misty forest photo + grading layers ——— */}
      <div aria-hidden="true" className="absolute inset-0">
        <motion.div style={{ y: photoY }} className="absolute -inset-y-12 inset-x-0">
          {/* Soft blur leans into the mist and hides upscaling of the source photo */}
          <Image
            src={FOREST_IMG}
            alt=""
            fill
            priority
            placeholder="blur"
            blurDataURL={FOREST_BLUR}
            sizes="100vw"
            className="scale-[1.06] object-cover blur-[2px]"
          />
        </motion.div>

        {/* Color grade: deepen the greens, settle the highlights */}
        <div className="absolute inset-0 bg-forest-900/25 mix-blend-multiply" />

        {/* Legibility: strong on the copy column, lighter over the media card */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/55 to-forest-950/25" />
        {/* Seat the navbar */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-forest-950/80 to-transparent" />

        {/* Drifting fog bands — disabled for reduced motion */}
        <div className="absolute inset-y-[18%] -left-[20%] w-[140%] animate-mist bg-mist-band motion-reduce:animate-none" />
        <div className="absolute inset-y-[42%] -left-[20%] w-[140%] animate-mist-slow bg-mist-band opacity-70 motion-reduce:animate-none" />

        {/* Vignette + filmic grain */}
        <div className="absolute inset-0 bg-vignette" />
        <div className="film-grain absolute inset-0 opacity-[0.05]" />

        {/* Melt into the page surface below */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-cream to-transparent dark:from-night" />
      </div>

      <div className="section-shell relative z-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* ——— Left: copy ——— */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cream backdrop-blur-md">
              <Leaf className="h-3.5 w-3.5 text-moss-300" aria-hidden="true" />
              {site.tagline}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-cream-soft drop-shadow-[0_2px_24px_rgba(8,15,10,0.55)] sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 text-base font-medium text-moss-300 sm:text-lg"
          >
            {site.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-balance leading-relaxed text-cream/80"
          >
            {site.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream/70"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-moss-300" aria-hidden="true" />
              {site.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-moss-300" aria-hidden="true" />
              {site.education.degree} · GPA {site.education.gpa}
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
            className="group mt-12 inline-flex items-center gap-2.5 text-sm text-cream/60 transition-colors hover:text-cream"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-moss-300">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </span>
            Scroll to explore
          </motion.a>
        </motion.div>

        {/* ——— Right: framed forest media card + floating cards ——— */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <motion.div
            style={{ y: sceneY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.65, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] border border-white/15 shadow-cinematic"
          >
            <div className="relative aspect-[6/5]">
              {/* Sharper second crop of the same photo — native-resolution at card size */}
              <Image
                src={FOREST_IMG}
                alt="Misty evergreen forest valley at dawn"
                fill
                placeholder="blur"
                blurDataURL={FOREST_BLUR}
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 36rem, 92vw"
                className="object-cover"
              />
              {/* Inner grade + glass caption strip */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-forest-950/20" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-forest-950/55 px-4 py-3 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-moss-300">
                    <Leaf className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{site.tagline}</span>
                  </p>
                  <p className="mt-0.5 truncate font-serif text-sm font-semibold text-cream-soft">
                    {site.location}
                  </p>
                </div>
                <GrowthSpark className="h-8 w-24 shrink-0" />
              </div>
            </div>
          </motion.div>

          {/* Floating cards drift slightly faster for depth.
              `absolute inset-0` keeps the layer's box identical to the
              media card so the cards stay anchored once the transform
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
              className="absolute -left-3 bottom-20 sm:-left-8"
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
          ? "bg-cream-soft text-forest-900 shadow-cinematic hover:bg-cream"
          : "border border-white/25 bg-white/[0.06] text-cream backdrop-blur-md hover:border-moss-300/70 hover:bg-white/[0.12]"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </motion.a>
  );
}

function CodeCard() {
  return (
    <div className="w-[230px] rounded-2xl border border-white/15 bg-forest-950/90 p-4 font-mono text-[11px] leading-relaxed shadow-cinematic backdrop-blur-md sm:w-[250px]">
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
    <div className="rounded-2xl border border-white/15 bg-forest-950/70 px-4 py-3 shadow-cinematic backdrop-blur-md">
      <div className="flex items-center gap-2 text-xs font-medium text-cream/85">
        <Leaf className="h-3.5 w-3.5 text-moss-300" />
        Building with purpose
      </div>
      <GrowthSpark className="mt-2 h-9 w-28" />
    </div>
  );
}

/** Small upward trend line — quiet nod to growth. */
function GrowthSpark({ className = "h-8 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 36" className={className} aria-hidden="true">
      <polyline
        points="2,30 22,24 42,27 62,16 82,19 102,8 118,4"
        fill="none"
        stroke="#9eb284"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="118" cy="4" r="3" fill="#9eb284" />
    </svg>
  );
}
