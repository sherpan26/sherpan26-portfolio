# Nima Sherpa — Portfolio

A nature-inspired software engineer portfolio for Nima Sherpa — Rutgers CS student, incoming Java Developer Intern at Fiserv. Deep forest greens, glassmorphism, and smooth motion — built to feel calm, premium, and recruiter-ready.

**Tagline:** *Growing ideas into reliable software.*

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with a custom forest palette
- [Framer Motion](https://www.framer.com/motion/) for animations
- [lucide-react](https://lucide.dev/) icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build + type-check
```

## Editing content

All content lives in small data files — no JSX edits needed for day-to-day updates:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, tagline, intro, location, education, contact links, nav items |
| `src/data/projects.ts` | Featured projects (with case studies) + "More Projects" grid |
| `src/data/experiences.ts` | Experience timeline (roles, dates, locations, bullets, tech) |
| `src/data/leadership.ts` | Leadership & community roles |
| `src/data/skills.ts` | Tech ecosystem categories |
| `src/data/growing.ts` | "Currently Growing" cards |
| `src/data/updates.ts` | Latest updates / video cards |

### Before you publish

1. **Resume** — `public/resume.pdf` is a generated placeholder with your contact info; replace it with your real resume export.
2. **Mini project tech** — the tech pills for the "More Projects" grid in `src/data/projects.ts` are conservative guesses; tune them to match each repo.
3. **Live demos** — add a `demoUrl` to a featured project once a demo is deployed (cards show "Demo coming soon" until then).
4. **Updates** — swap the placeholder cards in `src/data/updates.ts` with real posts; add an `href` to make a card clickable.

## Structure

```
src/
  app/            # layout, page, global styles, favicon
  components/     # one component per section + shared pieces
  data/           # all editable content
public/
  resume.pdf      # placeholder — replace with your own
```

Light/dark theme is toggled from the navbar, persists in `localStorage`, and respects the system preference on first visit. Animations respect `prefers-reduced-motion`.
