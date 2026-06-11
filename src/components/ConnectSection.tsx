"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { site } from "@/data/site";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const connectLinks = [
  {
    id: "email",
    title: "Email",
    value: site.email,
    actionLabel: "Send a message",
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    value: site.linkedinLabel,
    actionLabel: "View profile",
    href: site.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    id: "github",
    title: "GitHub",
    value: site.githubLabel,
    actionLabel: "View repos",
    href: site.github,
    icon: Github,
    external: true,
  },
  {
    id: "resume",
    title: "Resume",
    value: "Download my resume",
    actionLabel: "Download PDF",
    href: site.resumeUrl,
    icon: FileDown,
    external: false,
  },
] as const;

export default function ConnectSection() {
  return (
    <section id="connect" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          align="center"
          eyebrow="Say hello"
          title="Connect With Me"
          subtitle="Let's build something meaningful together."
        />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          {/* Quick links */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {connectLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Reveal key={link.id} delay={index * 0.08}>
                  <motion.a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="group glass-card flex h-full flex-col p-5 transition-colors duration-300 hover:border-forest-400/60 dark:hover:border-forest-500/50"
                    aria-label={`${link.title}: ${link.value}${link.external ? " (opens in a new tab)" : ""}`}
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl rounded-br-md bg-forest-600/10 text-forest-700 transition-colors duration-300 group-hover:bg-forest-600 group-hover:text-cream-soft dark:bg-forest-500/15 dark:text-forest-300 dark:group-hover:bg-forest-500 dark:group-hover:text-forest-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 font-serif text-base font-semibold text-ink dark:text-cream-soft">
                      {link.title}
                    </p>
                    <p className="mt-0.5 break-all text-xs text-ink-mute dark:text-moss-300/80">
                      {link.value}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-forest-700 dark:text-forest-300">
                      {link.actionLabel}
                      <ArrowUpRight
                        className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </p>
                  </motion.a>
                </Reveal>
              );
            })}
          </div>

          {/* Contact form */}
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Backend-free contact form: composes a prefilled email in the
 * visitor's mail app. Swap for a form service (Formspree, Resend…)
 * when you want real submissions.
 */
function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const inputClasses =
    "w-full rounded-2xl border border-forest-200/80 bg-white/60 px-4 py-3 text-sm text-ink placeholder:text-ink-mute/70 transition-colors focus:border-forest-500 dark:border-forest-800 dark:bg-night/60 dark:text-cream-soft dark:placeholder:text-moss-300/50";

  return (
    <form onSubmit={handleSubmit} className="glass-card flex h-full flex-col gap-4 p-7">
      <div>
        <h3 className="font-serif text-xl font-semibold text-ink dark:text-cream-soft">
          Send a quick note
        </h3>
        <p className="mt-1 text-sm text-ink-soft dark:text-moss-300">
          This opens your email app with everything pre-filled.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-moss-300"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClasses}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-moss-300"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-moss-300"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project, opportunity, or idea…"
          className={`${inputClasses} flex-1 resize-none`}
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-cream-soft shadow-glow-green transition-colors hover:bg-forest-600"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send message
      </motion.button>
    </form>
  );
}
