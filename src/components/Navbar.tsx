"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  FolderGit2,
  Home,
  Menu,
  Newspaper,
  Share2,
  Sprout,
  X,
} from "lucide-react";
import { navLinks, site, type SectionId } from "@/data/site";
import ThemeToggle from "@/components/ThemeToggle";

const navIcons: Record<SectionId, typeof Home> = {
  home: Home,
  experience: Briefcase,
  projects: FolderGit2,
  about: Sprout,
  updates: Newspaper,
  connect: Share2,
};

export default function Navbar() {
  const [active, setActive] = useState<SectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.nav
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.65, 0.36, 1] }}
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 text-cream backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-300 sm:px-4 ${
          scrolled
            ? "border-white/15 bg-forest-950/85 shadow-cinematic"
            : "border-white/10 bg-forest-950/60 shadow-soft"
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          aria-label={`${site.name} — back to top`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full rounded-tr-none bg-forest-500/25 font-serif text-sm font-bold text-moss-300 transition-colors duration-300 group-hover:bg-forest-500/40">
            {site.initials}
          </span>
          <span className="hidden font-serif text-base font-semibold tracking-tight md:block">
            {site.name}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => {
            const Icon = navIcons[id];
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                    isActive
                      ? "text-forest-950"
                      : "text-cream/75 hover:bg-white/[0.08] hover:text-cream"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-moss-300"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon className="relative h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative font-medium">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Mobile menu button */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/15 bg-forest-950/90 p-3 text-cream shadow-cinematic backdrop-blur-xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {navLinks.map(({ id, label }) => {
                const Icon = navIcons[id];
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        active === id
                          ? "bg-moss-300 text-forest-950"
                          : "bg-white/5 hover:bg-white/15"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
