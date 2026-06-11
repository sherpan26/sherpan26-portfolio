import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 bg-forest-950 text-cream">
      {/* Soft ridge transition into the footer */}
      <svg
        viewBox="0 0 1440 70"
        className="block h-10 w-full bg-cream text-forest-950 sm:h-14 dark:bg-night"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 70 L0 45 C 240 10, 480 60, 720 38 C 960 16, 1200 52, 1440 28 L 1440 70 Z"
          fill="currentColor"
        />
      </svg>

      <div className="section-shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full rounded-tr-none bg-forest-500/25 font-serif text-sm font-bold text-moss-300">
              {site.initials}
            </span>
            <p className="font-serif text-lg font-semibold">{site.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-moss-300">
            {site.tagline} Building scalable software with purpose and a love
            for continuous growth.
          </p>
          <div className="mt-5 flex gap-2.5">
            <FooterIconLink href={site.github} label="GitHub" external>
              <Github className="h-4 w-4" />
            </FooterIconLink>
            <FooterIconLink href={site.linkedin} label="LinkedIn" external>
              <Linkedin className="h-4 w-4" />
            </FooterIconLink>
            <FooterIconLink href={`mailto:${site.email}`} label="Email">
              <Mail className="h-4 w-4" />
            </FooterIconLink>
          </div>
        </div>

        {/* Navigate */}
        <nav aria-label="Footer">
          <p className="text-sm font-semibold uppercase tracking-wider text-moss-300">
            Navigate
          </p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Let's connect */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-moss-300">
            Let&apos;s Connect
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/75">
            Always open to interesting conversations and opportunities.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-3 inline-block break-all text-sm font-medium text-moss-300 transition-colors hover:text-cream"
          >
            {site.email}
          </a>
          <p className="mt-2 text-sm text-cream/60">{site.location}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Grown with Next.js, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterIconLink({
  href,
  label,
  external = false,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={external ? `${label} (opens in a new tab)` : label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream/85 transition-colors duration-200 hover:bg-forest-500 hover:text-cream"
    >
      {children}
    </a>
  );
}
